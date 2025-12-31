const mongoose = require("mongoose");

const articleSchema = mongoose.Schema({
  product_name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  discount: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
});

const article = mongoose.model("Article", articleSchema);

module.exports = article;
