const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { generateOtp } = require("../services/otpService");
const bcrypt = require("bcrypt");
const { verifyOtp } = require("../services/otpService");
const sendEmail = require("../utils/sendEmail");

//signup and send OTP
exports.signup = async (req, res) => {
    const { email, phone, password } = req.body;

    if (phone) {
        const exists = await User.findOne({ phone });
        if (exists) return res.status(400).json({ error: "Phone already in use" });
    }
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Email & password required" });
        }

        const identifier = email || phone;
        const otp = await generateOtp(identifier);
        await sendEmail(email, otp);

        // TODO: send OTP via email/SMS
        console.log("OTP:", otp);
        return res.json({ message: "OTP sent to email" });
    } catch (error) {
        console.error("SIGNUP ERROR:", error);
        return res.status(500).json({ error: "Failed to send OTP" });
    }
};

//verify OTP and create user
exports.verifySignupOtp = async (req, res) => {
    try {
        const { email, phone, password, otp } = req.body;

        const identifier = email || phone;
        const isValid = await verifyOtp(identifier, otp);

        if (!isValid) {
            return res.status(400).json({ error: "Invalid or expired OTP" });
        }

        const hashed = await bcrypt.hash(password, 10);

        const userData = {
            password: hashed,
            isVerified: true
        };

        if (email) {
            userData.email = email;
        }

        if (phone) {
            userData.phone = phone;
        }

        const user = await User.create(userData);

        res.json({ message: "Account created", userId: user._id });
    } catch (err) {
        console.error("VERIFY OTP ERROR:", err);
        res.status(500).json({ error: "Signup failed" });
    }
};

//forgot password
exports.forgotPassword = async (req, res) => {
    const { identifier } = req.body;
    const user = await User.findOne({
        $or: [{ email: identifier }, { phone: identifier }]
    });

    if (!user) return res.status(404).json({ error: "User not found" });

    const otp = await generateOtp(identifier);
    console.log("Reset OTP:", otp);

    res.json({ message: "OTP sent" });
};

//OTP and reset password
exports.resetPassword = async (req, res) => {
    const { identifier, otp, newPassword } = req.body;

    const valid = await verifyOtp(identifier, otp);
    if (!valid) return res.status(400).json({ error: "Invalid OTP" });

    const hashed = await bcrypt.hash(newPassword, 10);

    await User.updateOne(
        { $or: [{ email: identifier }, { phone: identifier }] },
        { password: hashed }
    );

    res.json({ message: "Password updated" });
};

exports.login = async (req, res) => {
    const { identifier, password } = req.body;

    const user = await User.findOne({
        $or: [{ email: identifier }, { phone: identifier }]
    });

    if (!user) return res.status(400).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({ token, user });
};
