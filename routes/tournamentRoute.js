import express from "express";
import { createTournament, submitScore, tournamentRegistration } from "../controller/tournamentController.js";

const tournamentRouter = express.Router();

tournamentRouter.post('/', createTournament);
tournamentRouter.post('/:id/register', tournamentRegistration)
tournamentRouter.post('/:id/score', submitScore)
tournamentRouter.get('/:id/leaderboard', leaderboard)

export default tournamentRouter;
