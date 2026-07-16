import express from "express";
import { createTournament, register_tournament } from "../controller/tournamentController.js";

const tournamentRouter = express.Router();

tournamentRouter.post('/', createTournament);
tournamentRouter.post('/:id/register', register_tournament)

export default tournamentRouter;
