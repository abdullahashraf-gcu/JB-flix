 const express = require('express')
 const movieController=require("../Controllers/movieController")
 const authController= require("../Controllers/authController");
 const userController = require("../Controllers/userController");
 const userRouter = express.Router();
 userRouter.route("/getAllUsers").get(authController.protect,userController.getAllUsers)
 userRouter.route("/update-password").patch(authController.protect,userController.updatePassword);
 userRouter.route("/update-user").patch(authController.protect,userController.updateme)


 module.exports=userRouter;