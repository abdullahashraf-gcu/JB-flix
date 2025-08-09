
const Movie = require("../Models/movieModels");
const ApiFeatures=require("../utils/apiFeatures")
const CustomError=require("../utils/customError");
const asyncErrorHandler= require("../utils/asyncError");


// exports.tester=(req,res,next)=>{
//    req.query = Object.assign(Object.create(null), {
//     sort: '-ratings',
//     limit: '5'
//   });
  
//   console.log('Modified query:', req.query);
//   console.log('Keys:', Object.keys(req.query));
  
//   next();
// }


exports.getAllMovie = asyncErrorHandler( async (req, res) => {
  
    // const excludeFields = ["sort", "page", "fields", "limit"];
    // let queryObj = { ...req.query };
    // excludeFields.forEach((item) => {
    //   delete queryObj[item];
    // });
    console.log('reaching here')
    console.log(req.query)

    const features = new ApiFeatures(Movie.find(),req.query).filter().sort().limitFields().paginate();
    let movies= await features.query

    // console.log(req.query);
    // const obj = convertOperators(queryObj);
    // console.log(obj);
    // console.log(queryObj);
    // let query = Movie.find(queryObj);

    // if (req.query.sort) {
    //   query.sort(`${req.query.sort}`);
    //   console.log(req.query.sort);
    // } else {
    //   query.sort("-createdAt");
    // }

    // if(req.query.fields){
    //     let fields = req.query.fields.split(',').join(' ');
    //     const fd=JSON.stringify(fields)

    //     console.log(fd)
    //     query.select(fd);
    // }else{
    //     query.select("-__v");
    // }

    // const page = 1*req.query.page||1;
    // const limit= 1*req.query.limit||5;

    // const skip= (page-1)*limit;

    // query=query.skip(skip).limit(limit);

    // if(req.query.page){
    //     const movieCount = await Movie.countDocuments();
    //     if(skip>=movieCount){
    //         throw new Error("This page is not found")
    //     }
    // }


    // const movies = await query;

    res.status(200).json({
      status: "success",
      length: movies.length,
      movies,
    });
})

exports.getMovie = asyncErrorHandler( async (req, res) => {

    
    const movie = await Movie.findById(req.params.id);
      if(!movie){
        res.status(404).json({
          status:"Fail",
          message: "Movie with id:"+ req.param.id+"not Found in the database"
        })
      }
    res.status(200).json({
      status: "success",
      movie,
    });
  
})

exports.updateMovie = asyncErrorHandler( async (req, res) => {
  
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
     
    if(!updatedMovie){
        res.status(404).json({
          status:"Fail",
          message: "Movie with id:"+ req.param.id+"not Found in the database"
        })
      }
    res.status(200).json({
      status: "success",
      updatedMovie,
    });
  
})

exports.createMovie = asyncErrorHandler(async (req, res) => {
  
    const movie = await Movie.create(req.body);

    res.status(201).json({
      status: "success",
      movie,
    });
  
})

exports.deleteMovie = asyncErrorHandler( async (req, res,next) => {

  console.log(req.user)  
  if(!(req.user.role==="admin")){
    const err = new CustomError("You are not permitted to deleted a movie");
    return next(err);
  }

    const deletedMovie = await Movie.findByIdAndDelete(req.params.id, req.body);
    
    if(!deletedMovie){
     return res.status(404).json({
          status:"Fail",
          message: "Movie with id:"+ req.params.id+"not Found in the database"
        })
      }
    res.status(200).json({
      status: "success",
      message: "Document Deleted",
    });
  
})

exports.getMovieStats = asyncErrorHandler( async (req,res)=>{

   const stats = await Movie.aggregate([
    { $match: { ratings: { $gte: 4.5 } } },
    {
      $group: {
        _id: "$releaseYear",
        avgRating: { $avg: "$ratings" },
        avgPrice: { $avg: "$price" },
        minPrice: { $min: "$price" },
        maxPrice: { $max: "$price" },
        movieCount: { $sum: 1 }
      }
    },
    {$addFields:{releaseYear:"$_id"}},
    {
      $project: {
        _id: 1,
        avgRating: { $round: ["$avgRating", 2] },
        avgPrice:  { $round: ["$avgPrice", 2] },
        minPrice:  { $round: ["$minPrice", 2] },
        maxPrice:  { $round: ["$maxPrice", 2] },
        movieCount: 1
      }
    },
    { $sort: { movieCount: -1 } }
  ]);


    res.status(200).json({
        status: "success",
        length:stats.length,
        stats,
      });
   
})

exports.getMovieByGenre = asyncErrorHandler( async (req, res) => {

  const genre = req.params.genre;

    const pipeline = [
      { $unwind: "$genres" },
      {
        $group: {
          _id: "$genres",
          movieCount: { $sum: 1 },
          movies: { $push: "$name" }
        }
      },
      { $addFields: { genre: "$_id" } },
      { $project: { _id: 0 } },
      { $sort: { movieCount: -1 } }
    ];

    if (genre !== "all" &&  genre !== "All") {
      pipeline.push({ $match: { genre: genre } });
    }

    const movies = await Movie.aggregate(pipeline);

    res.status(200).json({
      status: "success",
      length: movies.length,
      movies
    });
  
})

