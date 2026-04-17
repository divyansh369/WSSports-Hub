import express from "express";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello From Express !!!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running at http://localhost:${process.env.PORT || 3000}`);
});
