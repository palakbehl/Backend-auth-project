import express from "express";

import {
    registerUser,
    loginUser,
    adminRoute
} from "../controllers/auth.controller.js";

import {

    forgotPassword,

    resetPassword, 
    logoutUser,
    refreshAccessToken

} from "../controllers/auth.controller.js";

import {

   protect,
   authorizeRoles

} from "../middleware/auth.middleware.js";

import {

    getProfile

} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);
router.post(
    "/forgot-password",
    forgotPassword
);

router.post(
    "/reset-password/:token",
    resetPassword
);

router.get(
   "/profile",
   protect,
   getProfile
);

router.get(

   "/admin",

   protect,

   authorizeRoles("admin"),

   adminRoute

);
router.post(
   "/logout",
   logoutUser
);
router.post(
   "/refresh-token",
   refreshAccessToken
);
export default router;

// Request
//    ↓
// protect middleware
//    ↓
// JWT verified
//    ↓
// authorizeRoles("admin")
//    ↓
// Check role
//    ↓
// Allow or deny