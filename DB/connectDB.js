const mongoose = require("mongoose");
const dotenv = require("dotenv");

function connectedDB() {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("DB is connected");
    })
    .catch((err) => {
      console.log("DB not connected", err);
    });
}

module.exports = connectedDB;
