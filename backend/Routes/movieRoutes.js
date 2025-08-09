 const express = require('express')
 const movieController=require("../Controllers/movieController")
 const authController= require("../Controllers/authController");



  
// app.get("/api/v1/movie",getAllMovie)
// app.get("/api/v1/movie/:id",getMovie)
// app.patch("/api/v1/movie/:id",updateMovie)
// app.post("/api/v1/movie",createMovie)
// app.delete("/api/v1/movie/:id",deleteMovie)
 const movieRouter = express.Router();

// movieRouter.param("id",movieController.checkId)

//  movieRouter.route("/highest-rated").get(movieController.tester,movieController.getAllMovie)

movieRouter.route("/Stats").get(movieController.getMovieStats)
movieRouter.route("/Genre/:genre").get(movieController.getMovieByGenre)

movieRouter.route("/").get(authController.protect,movieController.getAllMovie)
                      .post(authController.protect,movieController.createMovie)
                    //   .delete(movieController.tester)

movieRouter.route("/:id").get(authController.protect,movieController.getMovie)
                         .patch(authController.protect,movieController.updateMovie)
                         .delete(authController.protect,movieController.deleteMovie)

 module.exports=movieRouter;