const User = require("../Models/userModel");
const jwt = require("jsonwebtoken");
const CustomError = require("../utils/customError");
const bcrypt = require("bcryptjs");
const asyncErrorHandler = require("../utils/asyncError");
const util = require("util")
const sendEmail= require("../utils/email");
const crypto = require("crypto")

exports.getAllUsers= asyncErrorHandler(async(req,res,next)=>{
const users= await User.find();
 res.status(200).json({
    status:"success",
    length: users.length,
    users
 })
})

exports.updatePassword= asyncErrorHandler(async(req,res,next)=>{
      const user = await User.findById(req.user._id).select('+password');

      if(!(await user.comparePassword(req.body.currentPassword,user.password))){
        return next(new CustomError("The current password you provided is wrong",401));
      }

      user.password= req.body.password;
      user.confirmPassword= req.body.confirmPassword;
      user.passwordChangedAt= Date.now();
      await user.save();

      const token = signToken(user._id);
      res.status(200).json({
        status:"success",
        token
      })
})

exports.updateme= asyncErrorHandler(async(req,res,next)=>{
    if(req.body.password|| req.body.confirmPassword){
        return new CustomError("You cannot update Your password using this endPoint",401);
    }

    const updatedUser= await User.findByIdAndUpdate(req.user._id,req.body,{runValidators:true,new:true});

    res.status(200).json({
        status:"success",
        updatedUser
    })
})
