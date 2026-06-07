const express = require("express");
const cors = require("cors");
const waitlistRouter = require("./routes/waitlist");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/waitlist", waitlistRouter);


app.get("/", (req, res) => {
  res.json({ status: "ok", message: "PRODJET API is running" });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});