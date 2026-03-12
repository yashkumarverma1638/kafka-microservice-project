const express = require("express");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

mongoose.connect(
  "mongodb+srv://yashverma:yashverma@cluster0.lacffje.mongodb.net/",
);

app.use("/users", userRoutes);

app.listen(3000, () => {
  console.log("User service running on port 3000");
});
