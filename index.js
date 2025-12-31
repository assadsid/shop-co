const express = require("express");
const mongoose = require("mongoose");
const Article = require("./models/article.models");
const multer = require("multer");
const path = require("path");

const app = express();

//Database Connection MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/article-ecom")
  .then(() => console.log("Database Connected"));

// Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// Multer Disk Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "./public/uploads"));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + file.fieldname;
    cb(null, uniqueSuffix);
  },
});

const uploadImage = multer({ storage: storage });

//Routes
app.get("/", async (req, res) => {
  try {
    const articleData = await Article.find(); // DB se sab products
    res.render("home", { articleData });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

app.get("/upload-article", (req, res) => {
  res.render("upload");
});

app.post("/upload-article", uploadImage.single("image"), async (req, res) => {
  try {
    const newArticle = new Article({
      product_name: req.body.product_name,
      price: req.body.price,
      discount: req.body.discount,
      image: req.file.filename,
    });
    const articleData = await Article.findOne({
      product_name: req.body.product_name,
    });
    if (articleData) {
      res
        .status(200)
        .send({ success: false, message: "Product Already Exist" });
      res.redirect("home");
    } else {
      const newArticleData = await newArticle.save();
      res.redirect("/");
      //   res.status(200).send({ success: true, message: "Product Added" });
    }
  } catch (error) {
    res.status(400).send(error.message);
  }
  //   res.json(newArticleData);
  //   res.render("upload");
});

app.listen(3000, () => console.log("Server is running on 3000"));
