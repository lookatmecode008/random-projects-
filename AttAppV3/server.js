const express = require("express");

const app = express();

app.use(express.static("public"));

app.get("/api/test", (req, res) => {
  res.json({
    message: "This message comes form the server",
    status: "Online",
  });
});

app.use(express.json());

app.post("/api/attendance", (req, res) => {
  const attendance = req.body;

  //shows in vs code terminal
  console.log(`We got ${attendance}`);
  res
    .status(201)
    .json({ message: `We got the employee, bro`, received: "attendance" });
});

app.listen(3000, () => {
  console.log("we good, dawg!");
});
