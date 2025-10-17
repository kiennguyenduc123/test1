import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {type:String, required: true, unique: true},
    email: {type:String, required: true, unique: true},
    password: {type:String, required: true},
    avatar: {type:String, default: ""},
    age: {type:Number, default:"",require: true},
    phone: {type:String, default: ""},
    role: {type:String , enum: ['user', 'admin'], default: 'user'},
    nativeLanguage: {type:String, default: "Vietnamese"},
    learnedLanguage: {type:String, default: "English"},
    level: {type:Number, default: 1},
    xp: {type:Number, default: 0},
    streak: {type:Number, default: 0},
    isPremium: {type:Boolean, default: false},
    achievements: {type: Array, default: []},
    refreshToken: {type:String, default: ""},
    // resetPasswordToken: { type: String },
    // resetPasswordExpiresAt: { type: Date },
    verificationToken: { type: String },
    verificationTokenExpiresAt: { type: Date },
}, {timestamps: true});

const User = mongoose.model('User', userSchema);

module.exports = User;