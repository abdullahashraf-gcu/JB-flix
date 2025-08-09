const CustomError = require("../utils/customError");
const dotenv = require("dotenv");
dotenv.config({ path: "../config.env" });

// Development error details
const devErrors = (res, error) => {
  res.status(error.statusCode).json({
    success: false,
    status: error.status,
    message: error.message,
    stack: error.stack,
    error,
  });
};

// Specific error handlers
const castErrorHandle = (err) => {
  return new CustomError(`Invalid value for ${err.path}: ${err.value}`, 400);
};

const validationErrorHandle = (err) => {
  const errors = Object.values(err.errors).map((val) => val.message);
  return new CustomError(`Invalid input data: ${errors.join(". ")}`, 400);
};

const duplicateErrorHandle = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  return new CustomError(`A record with ${field} "${value}" already exists.`, 400);
};

const jwtErrorHandle = () => new CustomError("Invalid or expired token. Please log in again.", 401);
const tokenExpiredHandle = () => new CustomError("Your session has expired. Please log in again.", 401);

// Production error details
const prodErrors = (res, error) => {
  if (error.isOperational) {
    res.status(error.statusCode).json({
      success: false,
      status: error.status,
      message: error.message,
    });
  } else {
    res.status(500).json({
      success: false,
      status: "Error",
      message: "Something went wrong, please try again later.",
    });
  }
};

// Global error middleware
module.exports = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "Error";

  if (process.env.NODE_ENV === "development") {
    devErrors(res, error);
  } else if (process.env.NODE_ENV === "production") {
    if (error.name === "CastError") error = castErrorHandle(error);
    if (error.code === 11000) error = duplicateErrorHandle(error);
    if (error.name === "ValidationError") error = validationErrorHandle(error);
    if (error.name === "JsonWebTokenError") error = jwtErrorHandle();
    if (error.name === "TokenExpiredError") error = tokenExpiredHandle();

    prodErrors(res, error);
  }
};
