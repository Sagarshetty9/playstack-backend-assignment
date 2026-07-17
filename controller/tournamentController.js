import Tournament from "../model/tournamentSchema.js";
import Registration from "../model/registrationSchema.js";
import Player from "../model/playerSchema.js";
import Score from "../model/scoresSchema.js";

export const createTournament = async (req, res) => {
  const { name, maxPlayers } = req.body;

  if (!name || !maxPlayers) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (maxPlayers <= 0) {
    return res
      .status(400)
      .json({ message: "Max player Should be More than 0" });
  }

  try {
    const newTournament = new Tournament({ name, maxPlayers });
    await newTournament.save();

    return res.status(201).json({
      message: "Tournament created successfully",
      tournament: newTournament,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const tournamentRegistration = async (req, res) => {
  const { playerId } = req.body;
  const tournamentId = req.params.id;

  try {
    const player = await Player.findById(playerId);

    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({ message: "Tournament not found" });
    }

    const registered = await Registration.findOne({
      tournamentId,
      playerId,
    });

    if (registered) {
      return res.status(409).json({
        message: "Player is already registered",
      });
    }

    const registeredCount = await Registration.countDocuments({
      tournamentId,
    });

    if (registeredCount >= tournament.maxPlayers) {
      return res.status(400).json({
        message: "Tournament is full",
      });
    }

    const registration = new Registration({ tournamentId, playerId });

    await registration.save();

    return res.status(201).json({
      message: "Player registered successfully",
      registration,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const submitScore = async (req, res) => {
  const tournamentId = req.params.id;
  const { playerId, score } = req.body;

  try {
    const player = await Player.findById(playerId);
    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      return res.status(404).json({ message: "Tournament not found" });
    }
    const registered = await Registration.findOne({
      tournamentId,
      playerId,
    });

    if (!registered) {
      return res
        .status(400)
        .json({ message: "Player is not registered in this tournament" });
    }

    if (score < 0) {
      return res.status(400).json({ message: "Score should not be negative" });
    }
    const prevScore = await Score.findOne({ tournamentId, playerId });

    if (prevScore) {
      await Score.findOneAndUpdate(
        { tournamentId, playerId },
        { score },
        { new: true },
      );

      return res.status(200).json({ message: "Score updated successfully" });
    }

    const newScore = new Score({ tournamentId, playerId, score });
    await newScore.save();

    return res.status(201).json({
      message: "Score submitted successfully",
      score: newScore,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const leaderboard = async (req, res) => {
  const tournamentId = req.params.id;

  try {
    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        message: "Tournament not found",
      });
    }

    const topPlayers = await Score.find({ tournamentId }).sort({ score: -1 });
    return res.status(200).json({
      message: "Leaderboard fetched successfully",
      leaderboard: topPlayers,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export const playerScore = async (req, res) => {
  const tournamentId = req.params.id;
  const playerId = req.params.playerId;

  try {
    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({ message: "Tournament not found" });
    }

    const leaderboard = await Score.find({ tournamentId }).sort({ score: -1 });

    const playerIndex = leaderboard.findIndex(
      (player) => player.playerId.toString() === playerId,
    );

    if (playerIndex === -1) {
      return res.status(404).json({
        message: "Player score not found",
      });
    }

    return res.status(200).json({
      message: "Player rank fetched successfully",
      rank: playerIndex + 1,
      score: leaderboard[playerIndex].score,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
