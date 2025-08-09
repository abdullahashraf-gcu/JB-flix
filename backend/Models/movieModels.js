const mongoose = require("mongoose")
const fs = require("fs");

const movieSchema= new mongoose.Schema({
    name:{
        type: String,
        required:[true,"name is a required field"],
        unique:true,
        trim:true,
        minLength:[4,"movie name must have atleast 4 characters"]
    },
    description:{
        type: String,
        trim:true
    },
    duration:{
        type: Number,
        required:[true,"duration is a required field"]
    },
    ratings:{
        type:Number,
        default:1.0
    },
    totalRatings:{
        type:Number
    },
    releaseYear:{
        type:Number,
        required:[true,"Duration is a required field"]
    },
    releaseDate:{
        type : Date
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
    genres:{
        type:[String],
        requires:[true,"genres is a required field"]
    }
    ,
    directors:{
        type:[String],
        requires:[true,"directors is a required field"]
    }
    ,
    actors:{
        type:[String],
        requires:[true,"actors is a required field"]
    },
    coverImage:{
        type : String,
        required:[true,"Cover image is a required field"]
    },
    price:{
        type:Number,
        required:[true,"Price is a required field"]

    },
    createdBy: String
},{
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})

movieSchema.virtual("durationInHours").get(function (){
    return (this.duration/60).toFixed(1);
})

movieSchema.pre("save",function(next){
    this.createdBy="Jb Jutt";
    next();
})

movieSchema.post("save",function(doc,next){
    const content=`A new movie document with movie name ${doc.name} is created by  ${doc.createdBy} at ${doc.createdAt} \n`;
    fs.writeFileSync("./utils/log.txt",content,{flag:'a'},(err)=>{
        console.log(err.message);
    })
   next();
})


const Movie= mongoose.model('Movie',movieSchema);

module.exports= Movie;