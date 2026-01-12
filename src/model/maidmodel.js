const mongoose = require("mongoose");

const MaidSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    sex: {
      type: String,
      required: true,
    },
    phonenumber: {
      type: Number,
      required: true,
    },
    aadharnumber: {
      type: Number,
      required: true,
    },
    jobrole: {
      type: String,
      required: true,
    },
    workinghours: {
      type: String,
      required: true,
    },
  },
  { versionKey: false }
);
module.exports = mongoose.model("maid", MaidSchema);
