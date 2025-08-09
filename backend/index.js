const express = require('express');
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
// Note: xss-clean is deprecated, using helmet for XSS protection

const movieRouter = require("./Routes/movieRoutes");
const authRouter = require("./Routes/authRouter");
const userRouter = require("./Routes/userRouter");
const CustomError = require("./utils/customError");
const globalErrorHandler = require("./Controllers/errorController");

const app = express();


app.use(helmet());
app.use(cors({ 
  origin: process.env.CLIENT_URL || "http://localhost:3001",
  credentials: true 
}));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
// XSS protection is handled by helmet
app.use(morgan("dev"));

const limiter = rateLimit({
    max: 1000,
    windowMs: 60 * 60 * 1000,
    message: "Too many requests from this IP, please try again in an hour!"
});
app.use("/api", limiter);

app.use('/api/v1/movie', movieRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);

app.use((req, res, next) => {
  const err = new CustomError(`This route ${req.originalUrl} does not exist on server`,404);
  next(err);
});

app.use(globalErrorHandler);

module.exports = app;
