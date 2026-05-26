import User from "../models/user.models.js";
import ApiError from "../utils/api-error.js";
import ApiResponse from "../utils/api-response.js";
import { generateToken } from "../utils/jwt-utils.js";

export const register = async (req, res) => {
  //take name, email,password
  //validate it
  //check existing user
  //register user
  //send response

  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      throw ApiError.badRequest("All fields are required");

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw ApiError.conflict("user already exists");
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    const userObj = user.toObject();
    delete userObj.password;

    ApiResponse.created(res, "User created successfully", userObj);
  } catch (error) {
    throw ApiError.conflict("Internal server bug");
  }
};

export const login = async (req, res) => {
  //take email and password
  //validate it
  // check if user existed or not
  // compare the password
  // generate token
  // set token

  try {
    const { email, password } = req.body;

    if (!email || !password) throw ApiError.conflict("Invalid credentials");

    const user = await User.findOne({ email }).select("+password");
    if (!user) throw ApiError.unauthorized("No users found");

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw ApiError.unauthorized("Invalid credentials");

    const token = generateToken({ id: user._id,role:user.role });

    res.cookie("token", token, {
      maxAge: 3 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    });

    const userObj = user.toObject();
    delete userObj.password;

    ApiResponse.ok(res, "User Loggedin successful", userObj);
  } catch (error) {
    throw ApiError.conflict("Internal Server Error");
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user;

    if (!userId) throw ApiError.unauthorized("Please Login first");

    const user = await User.findById(userId).select("-password");

    if (!user) throw ApiError.conflict("Please login");

    ApiResponse.ok(res, "User fetched successful", user);
  } catch (error) {
    throw ApiError.conflict("Internal server error");
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");

    ApiResponse.ok(res, "Logout successfull");
  } catch (error) {
    throw ApiError.conflict("Internal server error");
  }
};
