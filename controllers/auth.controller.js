import User from "../models/user.model.js";

import bcrypt from "bcrypt";

import jwt from "jsonwebtoken";
import crypto from "crypto";

import sendEmail from "../utils/sendEmail.js";

import {

   generateAccessToken,

   generateRefreshToken

} from "../utils/generateTokens.js";

// REGISTER USER

export const registerUser = async (req, res) => {

    try{

        const { name, email, password } = req.body;


        // CHECK EXISTING USER

        const existingUser =
            await User.findOne({ email });

        if(existingUser){

            return res.status(400).json({
                message: "User already exists"
            });

        }


        // HASH PASSWORD

        const hashedPassword =
            await bcrypt.hash(password, 10);


        // CREATE USER

        const user = await User.create({

            name,

            email,

            password: hashedPassword

        });


        res.status(201).json({
            message: "User Registered",
            user
        });

    }
    catch(error){

        res.status(500).json({
            message: error.message
        });

    }

};




// LOGIN USER

// export const loginUser = async (req, res) => {

//     try{

//         const { email, password } = req.body;


//         // FIND USER

//         const user =
//             await User.findOne({ email });

//         if(!user){

//             return res.status(400).json({
//                 message: "Invalid Credentials"
//             });

//         }


//         // VERIFY PASSWORD

//         const isMatch =
//             await bcrypt.compare(
//                 password,
//                 user.password
//             );

//         if(!isMatch){

//             return res.status(400).json({
//                 message: "Invalid Credentials"
//             });

//         }


//         // GENERATE JWT

// //         jwt.sign(

// //    {

// //       id: user._id,

// //       role: user.role

// //    },

// //    process.env.JWT_SECRET,

// //    {

// //       expiresIn: "1d"

// //    }

// // )

// const accessToken =
//    generateAccessToken(user);

// const refreshToken =
//    generateRefreshToken(user);


//         // STORE TOKEN IN COOKIE

//         res.cookie("token", token, {

//             httpOnly: true,

//             secure: false,

//             sameSite: "strict"

//         });


//         res.status(200).json({
//             message: "Login Successful"
//         });

//     }
//     catch(error){

//         res.status(500).json({
//             message: error.message
//         });

//     }

// };

export const loginUser = async (req, res) => {

    try{

        const { email, password } = req.body;


        // FIND USER

        const user =
            await User.findOne({ email });


        if(!user){

            return res.status(400).json({

                message:
                    "Invalid Credentials"

            });

        }


        // VERIFY PASSWORD

        const isMatch =
            await bcrypt.compare(

                password,

                user.password

            );


        if(!isMatch){

            return res.status(400).json({

                message:
                    "Invalid Credentials"

            });

        }


        // GENERATE TOKENS

        const accessToken =
            generateAccessToken(user);


        const refreshToken =
            generateRefreshToken(user);


        // STORE REFRESH TOKEN IN DATABASE

        user.refreshToken =
            refreshToken;


        await user.save();


        // SEND ACCESS TOKEN COOKIE

        res.cookie(

            "accessToken",

            accessToken,

            {

                httpOnly: true,

                secure: false,

                sameSite: "strict",

                maxAge:
                    15 * 60 * 1000

            }

        );


        // SEND REFRESH TOKEN COOKIE

        res.cookie(

            "refreshToken",

            refreshToken,

            {

                httpOnly: true,

                secure: false,

                sameSite: "strict",

                maxAge:
                    7 * 24 * 60 * 60 * 1000

            }

        );


        res.status(200).json({

            message:
                "Login Successful"

        });

    }
    catch(error){

        res.status(500).json({

            message:
                error.message

        });

    }

};

export const refreshAccessToken =
   async (req, res) => {

    try{

        // GET REFRESH TOKEN

        const refreshToken =
            req.cookies.refreshToken;


        if(!refreshToken){

            return res.status(401).json({

                message:
                    "Refresh token missing"

            });

        }


        // VERIFY REFRESH TOKEN

        const decoded =
            jwt.verify(

                refreshToken,

                process.env.JWT_REFRESH_SECRET

            );


        // FIND USER

        const user =
            await User.findById(
                decoded.id
            );


        if(

            !user ||

            user.refreshToken !== refreshToken

        ){

            return res.status(403).json({

                message:
                    "Invalid refresh token"

            });

        }


        // GENERATE NEW ACCESS TOKEN

        const newAccessToken =
            generateAccessToken(user);


        // SEND NEW ACCESS TOKEN

        res.cookie(

            "accessToken",

            newAccessToken,

            {

                httpOnly: true,

                secure: false,

                sameSite: "strict",

                maxAge:
                    15 * 60 * 1000

            }

        );


        res.status(200).json({

            message:
                "Access token refreshed"

        });

    }
    catch(error){

        return res.status(401).json({

            message:
                "Invalid refresh token"

        });

    }

};


export const forgotPassword = async (req, res) => {

    try{

        const { email } = req.body;


        // FIND USER

        const user =
            await User.findOne({ email });

        if(!user){

            return res.status(404).json({
                message: "User not found"
            });

        }


        // GENERATE RESET TOKEN

        const resetToken =
            crypto
                .randomBytes(32)
                .toString("hex");


        // HASH TOKEN

        const hashedToken =
            crypto
                .createHash("sha256")
                .update(resetToken)
                .digest("hex");


        // SAVE HASHED TOKEN

        user.resetPasswordToken =
            hashedToken;


        // TOKEN EXPIRY

        user.resetPasswordExpires =
            Date.now() + 15 * 60 * 1000;


        await user.save();


        // RESET URL

        const resetUrl =

`http://localhost:3000/api/auth/reset-password/${resetToken}`;


        // EMAIL MESSAGE

        const message =

`Reset your password using this link:

${resetUrl}

This link expires in 15 minutes.`;


        // SEND EMAIL

        await sendEmail({

            email: user.email,

            subject: "Password Reset",

            message

        });


        res.status(200).json({

            message:
                "Reset email sent"

        });

    }
    catch(error){

        res.status(500).json({

            message: error.message

        });

    }

};


export const resetPassword = async (req, res) => {

    try{

        const { token } = req.params;

        const { password } = req.body;


        // HASH INCOMING TOKEN

        const hashedToken =

            crypto
                .createHash("sha256")
                .update(token)
                .digest("hex");


        // FIND USER

        const user =
            await User.findOne({

                resetPasswordToken:
                    hashedToken,

                resetPasswordExpires:
                    { $gt: Date.now() }

            });


        if(!user){

            return res.status(400).json({

                message:
                    "Invalid or expired token"

            });

        }


        // HASH NEW PASSWORD

        const hashedPassword =

            await bcrypt.hash(
                password,
                10
            );


        // UPDATE PASSWORD

        user.password = hashedPassword;


        // REMOVE RESET TOKEN

        user.resetPasswordToken =
            undefined;

        user.resetPasswordExpires =
            undefined;


        await user.save();


        res.status(200).json({

            message:
                "Password Reset Successful"

        });

    }
    catch(error){

        res.status(500).json({

            message: error.message

        });

    }

};

export const getProfile = async (

    req,
    res

) => {

    res.status(200).json({

        message:
            "Protected Profile Route",

        user: req.user

    });

};

export const adminRoute = (

    req,
    res

) => {

    res.status(200).json({

        message:
            "Welcome Admin"

    });

};

export const logoutUser =
   async (req, res) => {

    const refreshToken =
       req.cookies.refreshToken;


    const user =
       await User.findOne({
          refreshToken
       });


    if(user){

       user.refreshToken = null;

       await user.save();

    }


    // CLEAR COOKIES

    res.clearCookie(
        "accessToken"
    );

    res.clearCookie(
        "refreshToken"
    );


    res.status(200).json({

       message:
          "Logged Out"

    });

};