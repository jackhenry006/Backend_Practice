const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("The database is connected sucessfully");
  } catch (error) {
    console.log("error is in the database connection", error);
  }
};

module.exports = connectDB;
