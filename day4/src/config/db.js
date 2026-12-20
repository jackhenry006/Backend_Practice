const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://ankit00:ankit1234@ankit0.bpeqmbu.mongodb.net/",
    );
    console.log("Database connected sucessfully");
  } catch (error) {
    console.log("Error in connecting DB", error);
  }
};

module.exports = connectDB;
