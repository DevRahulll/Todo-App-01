import mongoose from "mongoose";

const connToDB = async (url) => {
  try {
    const connect = await mongoose.connect(url);
    console.log(`DB connected successfully!`, connect.connection.host);
  } catch (error) {
    console.error("DB connection issue");
  }
};

export default connToDB;
