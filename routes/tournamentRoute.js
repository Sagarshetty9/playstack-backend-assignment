import express from "express";
import { createTournament } from "../controller/tournamentController.js";

const tournamentRouter = express.Router();

tournamentRouter.post('/', createTournament);
tournamentRouter.post('/:id/register')

export default tournamentRouter;
