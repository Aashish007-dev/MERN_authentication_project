import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import transporter from "../config/nodemailer.js";
import { EMAIL_VERIFY_TEMPLATE, PASSWORD_RESET_TEMPLATE } from "../config/emailTemplates.js";


export const registerController = async (req, res) => {
    const {name, email, password} = req.body;

     if(!name || !email || !password) {
            return res.status(400).json({success: false, message: "Please fill all fields"});
    }
    
    try {
        const existingUser = await userModel.findOne({email});
        if(existingUser){
            return res.status(400).json({success: false, message: "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new userModel({
            name,
            email,
            password: hashedPassword
        })
        await user.save();
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "7d"});
        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite : process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        
        // Sending Welcome Email
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: "Welcome to our platform",
            text: `Welcome to our platform. Your account has been created successfully with email Id : ${email}`
        }

        await transporter.sendMail(mailOptions);
        return res.status(201).json({success: true, message: "User registered successfully"});
            
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}


export const loginController = async (req, res) => {
    const {email, password} = req.body;
    if(!email || !password){
        return res.status(400).json({success: false, message:"Email and Password are required!"})
    }

    try{
        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({success: false, message: "User not found"});
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if(!isValidPassword){
            return res.status(400).json({success: false, message: "Invalid User"})
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "7d"});
        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite : process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000

        })

        return res.status(200).json({success: true, message: "User logged in successfully"});
    }
    catch(error){
        return res.status(500).json({success: false, message: error.message});
    }
}

export const logoutController = async (req, res) => {
    try {
        res.clearCookie("token",{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite : process.env.NODE_ENV === "production" ? "none" : "strict"
        });
        return res.status(200).json({success: true, message: "User logged out successfully"});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}

// Send's verification OTP to user's email
export const sentVerifyOtpController = async (req, res) => {
    const userId = req.userId;

    try {
        const user = await userModel.findById(userId);
        
        if(user.isAccountVerified){
            return res.status(400).json({success: false, message: "User is already verified"});
        }

      const otp = String( Math.floor(100000 + Math.random() * 900000));

      user.verifyOtp = otp;
      user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;
      await user.save();

      const mailOption = {
        from: process.env.SENDER_EMAIL,
        to: user.email,
        subject: "Verify your email",
        // text: `Your verification OTP is ${otp}. Verify your account using this OTP`,
        html: EMAIL_VERIFY_TEMPLATE.replace("{{email}}", user.email).replace("{{otp}}", otp),
      }

      await transporter.sendMail(mailOption);
      return res.status(200).json({success: true, message: "OTP sent successfully"});
        
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}

// Verify email using OTP
export const verifyEmailController = async (req, res) => {
    const userId = req.userId;
    const {otp} = req.body;

    if(!userId || !otp){
        return res.status(400).json({success: false, message: "User ID and OTP are required"});
    }

    try {
        const user = await userModel.findById(userId);
        
        if(!user){
            return res.status(400).json({success: false, message: "User not found"});
        }

        if(user.isAccountVerified){
            return res.status(400).json({success: false, message: "User is already verified"});
        }

        if(user.verifyOtp !== otp || user.verifyOtp === ""){
            return res.status(400).json({success: false, message: "Invalid OTP"});
        }

        if(user.verifyOtpExpireAt < Date.now()){
            return res.status(400).json({success: false, message: "OTP has expired"});
        }

        user.isAccountVerified = true;
        user.verifyOtp = "";
        user.verifyOtpExpireAt = 0;
        await user.save();

        return res.status(200).json({success: true, message: "Email verified successfully"});
    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}

// Check if user is authenticated
export const isAuthenticatedController = async (req, res) => {
    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({success: false, message: "Unauthorized"});
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded.id){
            return res.status(200).json({success: true, message: "User is authenticated"});
        }
    }catch(error){
        return res.status(500).json({success: false, message: error.message});
    }
}

// Sent reset password OTP
export const sendResetOtpController = async (req, res) => {
    const {email} = req.body;

    if(!email){
        return res.status(400).json({success: false, message: "Email is required"});
    }

    try {
        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({success: false, message:"User not found"})
        }
        const otp = String(Math.floor(100000 + Math.random() * 900000));

        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;
        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Password Reset OTP",
            // text: `Your reset password OTP is ${otp}. Reset your password using this OTP`,
            html: PASSWORD_RESET_TEMPLATE.replace("{{email}}", user.email).replace("{{otp}}", otp),

        }

        await transporter.sendMail(mailOption);
        return res.status(200).json({success: true, message: "OTP sent successfully"});

    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}

// Reset user Password
export const resetPasswordController = async (req, res) => {
    const {email, otp, newPassword} = req.body;

    if(!email || !otp || !newPassword){
        return res.status(400).json({success: false, message: "All fields are required"})
    }

    try {
        const user = await userModel.findOne({email});

        if(!user){
            return res.status(400).json({success: false, message: "User not Found"});
        }

        if(user.resetOtp !== otp || user.resetOtp === ""){
            return res.status(400).json({success:false, message:"Invalid otp"});
        }

        if(user.resetOtpExpireAt < Date.now()){
            return res.status(400).json({success: false, message:"Otp has expired!"});
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetOtp = "";
        user.resetOtpExpireAt = 0;
        await user.save();

        return res.status(200).json({success: true, message: "Password reset successfully"});

    } catch (error) {
        return res.status(500).json({success: false, message: error.message});
    }
}