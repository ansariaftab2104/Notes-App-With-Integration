const { default: mongoose } = require("mongoose");

// 1. connectDb code ->
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.mongoDB_uri);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("Error while connecting with Database", error);
  }
};

module.exports = connectDb; // export
