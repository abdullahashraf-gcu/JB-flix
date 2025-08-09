const fs = require('fs');
const mongoose = require('mongoose');
const Movie= require("./Models/movieModels");


// 1. MongoDB connection
  mongoose.connect("mongodb+srv://admin:LTG3nEUoz4Tr0FQX@cluster0.bfvvktl.mongodb.net/cineflex?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

//



// 3. Read JSON file
const moviesData = JSON.parse(fs.readFileSync('./movies.json', 'utf-8'));

// 4. Insert into DB
async function saveMovies() {
  try {
    await Movie.insertMany(moviesData);
    console.log(`✅ Inserted ${moviesData.length} movies into DB`);
  } catch (err) {
    console.error("❌ Error inserting movies:", err);
  } finally {
    mongoose.connection.close();
  }
}

saveMovies();
