import {User} from '../model/user.js';
import bcrypt from 'bcryptjs';
import {generateVerificationToken} from "../utils/generateVerificationToken.js";
import {generateJWTToken} from "../utils/generateJWTToken.js";
import {sendVerificationEmail, sendWelcomeEmail, sendPasswordResetEmail, sendResetSuccessEmail} from "../resend/email.js";
import crypto from 'crypto';
import {verifyToken} from "../middleware/verifyToken.js";


export const signup = async (req, res) => {
    const {name, email, password} = req.body;
    try {
        if (!name || !email || !password) {
            return res.status(400).json({message: 'All fields are required'});
        }

        const userAlreadyExist = await User.findOne({email});


        if(userAlreadyExist){
            return res.status(400).json({message: 'User already exists'});
        }

        const hashedPassword = await bcrypt.hash((password), 10);
        //console.log(password, hashedPassword);
        const verificationToken = generateVerificationToken();
       // console.log('Verification Token:', verificationToken);
        const user = new User({
            name,
            email,
            password: hashedPassword,
            verificationToken: verificationToken,
            verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000 //24 hours
        })

        await user.save();

        generateJWTToken(res, user._id);
        console.log(user.email)
        await sendVerificationEmail(user.email, verificationToken);

    res.status(201).json({
        success: true,
        message: 'User successfully saved',
        user: {
            ...user._doc,
            password: undefined
        }
    });
    } catch (e) {
        res.status(400).json({
            success: false,
            message: `In auth-controller: ${e.message}`
        })
    }
}


export const login = async (req, res) => {
        const {email, password} = req.body;
        try{
            const user = await User.findOne({
                email
            })

            if(!user){
                return res.status(400).json({success: false,message: 'Invalid email'});
            }

            const isPasswordValid = await bcrypt.compare(password, user.password)

            if(!isPasswordValid){
                return res.status(400).json({success: false,message: 'Invalid password'});
            }

            const isVerified = user.isVerified;
            if(!isVerified){
                return res.status(400).json({success: false,message: 'Email Not Verified'});
            }

            generateJWTToken(res, user._id);

            res.status(200).json({success: true, message: 'Login successfully'});
        }catch (e) {
            console.log("Error logging in", e);
            res.status(400).json({
                success: false,
                message: `Incorrect email or password: ${e}`
            })
        }



}


export const logout = async (req, res) => {
        res.clearCookie("token");
        res.status(200).json({
            success: true,
            message: 'Logout successfully'
        });
}

export const verifyEmail = async (req, res) => {
    const {code} = req.body;
    try{
        const user = await User.findOne({
            verificationToken: code,
            verificationTokenExpiresAt: { $gt: Date.now()}
        })

        if(!user){
            return res.status(400).json({success: false, message: 'Invalid or Expired Verification code'})
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpiresAt = undefined;

        await user.save();

        await sendWelcomeEmail(user.email, user.name)

        res.status(200).json({
            success: true,
            message: 'Email verification successfull',
        })
    }catch (e) {
        console.log(`error sending verification email: ${e}`);
        res.status(400).json({success: false, message: e.message})
    }
}

export const forgotPassword = async (req, res) => {
    const {email} = req.body;
    try{
        const user = await User.findOne({
            email
        })

        if(!user){
            res.status(400).json({success: false, message: 'User not found'})
        }

        const resetPasswordToken = crypto.randomBytes(32).toString('hex');
        const resetPasswordExpiresAt = Date.now() + 1 * 60 * 60 * 1000; // 1 HOUR

        user.resetPasswordToken = resetPasswordToken;
        user.resetPasswordExpiresAt = resetPasswordExpiresAt;

        await user.save();

        await sendPasswordResetEmail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetPasswordToken}`);

        res.status(200).json({success: true, message: 'Password reset email successfully'});
    }catch (e) {
        console.log(`error sending reset email: ${e}`);
        res.status(400).json({success: false, message: e.message})
    }
}

export const resetPassword = async (req, res) => {
    try{
        const {token} = req.params;
        const {password} = req.body;

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpiresAt: { $gt : Date.now()}
        })
        if(!user){
            return res.status(400).json({success: false, message: 'Invalid or Expired resest token'})
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpiresAt = undefined;

        await user.save();

        await sendResetSuccessEmail(user.email);

        res.status(200).json({success: true, message: 'Password reset successfully'});

    }catch (e){
        console.log(`error sending reset email: ${e}`);
        res.status(400).json({success: false, message: e.message})
    }
}

export const checkAuth = async(req, res) => {
    try{
        const user = await User.findById(req.userId)
        if(!user){
            return res.status(400).json({success: false, message: 'User not found'})
        }

        res.status(200).json({success: true,user:{...user._doc, password: undefined} ,message: 'User found'})

    }catch(err){
        console.log(`error check auth: ${err}`);
        res.status(400).json({success: false, message: err.message})
    }
}