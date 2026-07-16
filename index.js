import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/DB_config.js";
import playerRouter from "./routes/playerRoute.js";
import tournamentRouter from "./routes/tournamentRoute.js";

dotenv.config();

await connectDB();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("App is up and running");
});

app.use("/api/player", playerRouter);
app.use("/api/tournaments", tournamentRouter);

app.listen(PORT, () => {
  console.log(`Server running on localhost ${PORT}`);
});
