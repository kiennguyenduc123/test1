const jwt = require('jsonwebtoken');

const authentication = (req, res ,next) => {
    const authHeader = req.header("Authorization");
    const token = authHeader && authHeader.split(" ")[1];
    if(!token) {
        return res.status(401).json({message: "Access denied. No token provided."});
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();
    }catch (error) {
        console.log(error);
        res.status(500).json({message: "Internal server error" });
    }
}

module.exports = authentication;