const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  weight: Number,
  height: Number,
  goal: String,
  bmi: Number,
  plan: Object,
});

module.exports = mongoose.model("User", userSchema);
