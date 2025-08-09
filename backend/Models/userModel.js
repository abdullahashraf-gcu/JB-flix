const mongoose = require("mongoose");
const validator= require("validator");
const bcrypt = require("bcryptjs");
const crypto=require("crypto")


const userSchema = new mongoose.Schema({
   name:{
    type:String,
    required:[true,"Please enter your name"],
   },
   email:{
    type:String,
    required:[true,"Please enter your email"],
    lowercase:true,
    validate:[validator.isEmail,"Please enter your email"]
   },
   photo:String,
   password:{
    type:String,
    required:[true,"Please enter your password"],
    minlength:[8,"Password should be atleast 8 characters"],
    select:false
   },
   confirmPassword:{
    type:String,
    required:[true,"Please confirm your password"],
    validate:{
      validator:function(val){
       return this.password===val;
      }
      , message:"Password and confirm password does not matches"
    }
   },
   passwordChangedAt:{
      type: Date,
      default: Date.now
   }
,
 role:{
   type: String,
   required:[true,"role is a required field"],
   enum:["admin","user"],
   default:"user"
 },
 passwordResetToken:String,
 resetTokenExp:Date
})
userSchema.pre("save",async function(next){
     if(!this.isModified("password")){
      return next();
     }
     this.password=await bcrypt.hash(this.password,12);
     this.confirmPassword=undefined;

     next();
})

userSchema.methods.comparePassword= async (pas,pasDB)=>{
   return await bcrypt.compare(pas,pasDB)
};
userSchema.methods.isPasswordChanged=function(jwtTime){
     if(this.passwordChangedAt){
      const pasChangeTime= parseInt(this.passwordChangedAt.getTime()/1000,10);
      console.log(pasChangeTime,jwtTime);
      return jwtTime<pasChangeTime
     }
     return false;
}
userSchema.methods.createResetToken=function(){
   const resetToken = crypto.randomBytes(32).toString('hex');
   this.passwordResetToken=crypto.createHash('sha256').update(resetToken).digest("hex");
   this.resetTokenExp= Date.now()+ (10*60*1000);

   return resetToken
}

const User = mongoose.model("User",userSchema);

module.exports=User;