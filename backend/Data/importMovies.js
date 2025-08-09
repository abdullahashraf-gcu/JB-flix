const mongoose = require("mongoose")
const dotenv=require('dotenv');
dotenv.config({path:"./config.env"})
const movies= require("../Data/movie.json");
const Movie = require("../Models/movieModels")


const connectToDb = async()=>{
        await mongoose.connect(process.env.DB_URL,{
            useNewUrlParser:true
        }).then((conn)=>{
        console.log("✅ Connected to:", conn.connection.name)
        }).catch((err)=>{
        console.log("some error has occured")
        console.log(err)
        })
}

connectToDb();

console.log(process.argv)

async function importMovies() {
    try {
        await Movie.create(movies);
         console.log("movies imported to db")

    } catch (error) {
        console.log(error.message)
    }
    process.exit()
}
async function deleteMovies() {
    try {
        await Movie.deleteMany();
        console.log("movies deleted from db")

    } catch (error) {
        console.log(error)
    }
        process.exit()

}

if(process.argv[2]==="--import"){
    importMovies();
}else if(process.argv[2]==="--del"){
    deleteMovies();
}