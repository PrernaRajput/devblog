const Otp = require("../models/Otp");

exports.generateOtp = async (identifier) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.deleteMany({ identifier });
    await Otp.create({
        identifier,
        otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000) //5 mins
    });

    return otp;
};

exports.verifyOtp = async (identifier, otp) => {
    const record = await Otp.findOne({ identifier, otp });

    if (!record || record.expiresAt < new Date()) return false;

    await Otp.deleteMany({ identifier });//clean up
    return true;
};
