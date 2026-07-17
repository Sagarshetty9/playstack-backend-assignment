import express from "express";
import {
  createTournament,
  submitScore,
  tournamentRegistration,
  leaderboard,
  playerScore,
} from "../controller/tournamentController.js";

const tournamentRouter = express.Router();

tournamentRouter.post("/", createTournament);
tournamentRouter.post("/:id/register", tournamentRegistration);
tournamentRouter.post("/:id/score", submitScore);
tournamentRouter.get("/:id/leaderboard", leaderboard);
tournamentRouter.get("/:id/player/:playerId", playerScore);

export default tournamentRouter;
