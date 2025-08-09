const User = require("../Models/userModel");
const jwt = require("jsonwebtoken");
const CustomError = require("../utils/customError");
const bcrypt = require("bcryptjs");
const asyncErrorHandler = require("../utils/asyncError");
const util = require("util")
const sendEmail= require("../utils/email");
const crypto = require("crypto")

const signToken = (id) => {
  return jwt.sign({ id }, process.env.SS, {
    expiresIn: process.env.ET,
  });
};

exports.signup = asyncErrorHandler(async (req, res) => {
  const user = await User.create(req.body);

  const token = signToken(user._id);

  res.status(201).json({
    status: "success",
    token,
    user,
  });
});

exports.login = asyncErrorHandler(async (req, res, next) => {
  const email = req.body.email;
  const password = req.body.password;

  if (!email || !password) {
    const err = new CustomError("You must provide both email and password");
    return next(err);
  }

const user = await User.findOne({ email}).select('+password');
  if (!user) {
    const err = new CustomError(
      "Invalid Email. No user with this email exist on the database"
    );
    return next(err);
  }
  const isMatch = await user.comparePassword(password, user.password);

  if (!isMatch) {
    const err = new CustomError(
      "Incorrect password, Please enter the correct password"
    );
    return next(err);
  }

  const token = signToken(user._id);

  res.status(201).json({
    status: "success",
    token,
    user,
  });
});

exports.protect= asyncErrorHandler(async(req,res,next)=>{
      
    const testToken= req.headers.auth;
    if(!testToken ){
        const err = new CustomError("You are not logged in !",401);
        return next(err);

    }
  
    

    const decodedToken = await util.promisify(jwt.verify)(testToken,process.env.SS);

    const user = await User.findById(decodedToken.id);

    if(!user){
        const err = new CustomError("The user with the given token does not exists",401)
         return next(err);
      }


    if( await user.isPasswordChanged(decodedToken.iat)){
        const err= new CustomError("The password was changed recently. Please login again");
        return next(err);
    }
      req.user= user;
    next();

});

exports.rPas=(req,res,next)=>{
  return res.status(200).json({
    status:"success",
    data:req.user
  })
}

exports.forgotPassword=asyncErrorHandler(async(req,res,next)=>{
    console.log("forgotPassword triggered", new Date().toISOString(), req.body.email);
    const user = await User.findOne({email:req.body.email});
    if(!user){
      const err = new CustomError('User with this email does not exists');
      return next(err);
    }

    const resetToken = user.createResetToken();
    await user.save({validateBeforeSave:false});

    const resetUrl=`${req.protocol}://localhost:3001/reset-password/${resetToken}`;
    const message = `We have recieved reset req , use below link to reset password \n\n${resetUrl}\n\n This link is only valid for 10 mins `;
   
    try {
        await sendEmail({
        email:user.email,
        subject:"Password change request",
        message
      })

      return res.status(200).json({
        status:"success",
        message:"password reset link sent to the user email"
      })
    } catch (error) {
      user.passwordResetToken=undefined;
      user.resetTokenExp=undefined;
      await user.save({validateBeforeSave:false})
      console.error("Error sending password reset email:", error);
      return next(new CustomError(`There was an error reseting password ${error}`))
    }
   
})
exports.resetPassword=asyncErrorHandler(async(req,res,next)=>{

  const token = crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user = await User.findOne({passwordResetToken:token,resetTokenExp:{$gt: Date.now()}});

  if(!user){
    const error= new CustomError("Reset token expired or is invalid",400);
    return next(error);
  }
    user.password=req.body.password;
    user.confirmPassword=req.body.confirmPassword;
    user.passwordResetToken=undefined;
    user.resetTokenExp=undefined;
    user.passwordChangedAt= Date.now();
    if(user.password!== user.confirmPassword){
      const err = new CustomError("password and confirm password does not match");
      return next(err)
    }

    user.save();

    const loginToken = signToken(user._id);

    res.status(201).json({
      status:"success",
      token:loginToken,
      message:"Password Changed successfully"
    })

  
})



