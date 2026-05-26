import ApiError from "../utils/api-error.js";
import { verifyToken } from "../utils/jwt-utils.js";

export const authUser = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) throw ApiError.unauthorized("Please Login again");

    const decodedToken = verifyToken(token);

    req.user = decodedToken.id;

    next();
  } catch (error) {
    throw ApiError.unauthorized("Not allowed!!");
  }
};
