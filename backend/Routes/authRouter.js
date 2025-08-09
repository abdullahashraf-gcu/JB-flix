 const authController= require("../Controllers/authController");
 const express = require('express')

 const authRouter=express.Router();

 authRouter.route("/sign-up").post(authController.signup);
 authRouter.route("/login").post(authController.login);
 authRouter.route("/forgot-password").post(authController.forgotPassword);
 authRouter.route("/reset-password/:token").patch(authController.resetPassword);
 authRouter.route("/getUserId").get(authController.protect,authController.rPas)

 module.exports=authRouter;