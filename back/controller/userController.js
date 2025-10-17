const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../../../be/models/user');
const UserProgress = require("../../../be/models/userProgress");

const createUser = async (req, res) => {

    const { username, email, password,phone, role: userRole,age, nativeLanguage, learningLanguage } = req.body;
    try {
        if(!username || !email || !password) {
            return res.status(400).json({message: "Username, email and password are required."});
        }

        const exitstingUser = await User.findOne({email});
        if(exitstingUser) {
            return res.status(400).json({message: "User already exists."}); 
        }

        const hashedPassword =await bcrypt.hash(password, 10);
        const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();
        const verificationTokenExpiresAt = Date.now() + 3600000; // 1 hour from now
    
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            phone,
            age,
            role: userRole || 'user',
            nativeLanguage: nativeLanguage || 'Vietnamese',
            learnedLanguage: learningLanguage || 'English',
            verificationToken,
            verificationTokenExpiresAt,
        });

        await newUser.save();

        const token = jwt.sign(
            {id:newUser._id, email: newUser.email},
            process.env.JWT_SECRET,
            {expiresIn: '2h'}
        )

        const refreshToken = jwt.sign(
            {id:newUser._id, email: newUser.email},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        )

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true, // Cookie is not accessible via JavaScript
            secure: process.env.NODE_ENV === "production", // Use secure cookies in production
            sameSite: "Strict", // CSRF protection
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                password: newUser.password,
                phone,
                role: newUser.role, 
                age,
                nativeLanguage: newUser.nativeLanguage,
                learnedLanguage: newUser.learnedLanguage,
                verificationToken: newUser.verificationToken,
                verificationTokenExpiresAt: newUser.verificationTokenExpiresAt,
                token: token,
                refreshToken,
            }
        });
    }catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal server error" });
    }
}

const LoginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const crruser = await User.findOne({ email });
    if (!crruser) {
      return res.status(400).json({ message: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, crruser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

     let userProgress = await UserProgress.findOne({ userId: user._id });

    if (!userProgress) {
      // ❗ Nếu chưa có → tạo mới
      userProgress = await UserProgress.create({
        userId: crruser._id,
        userName: crruser.username,
        userImageSrc: crruser.avatar || "/mascot.svg",
        hearts: 5,
        points: 0,
        activeCourseId: null, // có thể set bằng 1 course default nếu muốn
      });
    }

    const token = jwt.sign(
      { id: crruser._id, email: crruser.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    const refreshToken = jwt.sign(
      { id: crruser._id, email: crruser.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    crruser.refreshToken = refreshToken;
    await crruser.save();

    return res.status(200).json({
      message: "Login successful",
      token,
      refreshToken,
      user: {
        id: crruser._id,
        username: crruser.username,
        email: crruser.email,
        phone: crruser.phone,
        role: crruser.role,
        nativeLanguage: crruser.nativeLanguage,
        learnedLanguage: crruser.learnedLanguage,
        xp: crruser.xp,
        streak: crruser.streak,
        level: crruser.level,
        userProgress
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


module.exports = { createUser, LoginUser };
