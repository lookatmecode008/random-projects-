const express = require("express");

const app = express();

app.use(express.static("public"));

app.get("/api/test", (req, res) => {
  res.json({
    message: "This message comes form the server",
    status: "Online",
  });
});

app.listen(3000, () => {
  console.log("we good, dawg!");
});
