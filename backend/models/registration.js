const mongoose = require("mongoose");
const registrationSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  dob: String,
  phone: String,
  pet: String,
  photo: String,
  address: String
});

module.exports = mongoose.model("Registration", registrationSchema);