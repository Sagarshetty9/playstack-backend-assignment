import Tournament from "../model/tournamentSchema.js";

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

    res.status(201).json({
      message: "Tournament created successfully",
      tournament: newTournament,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};


export const register_tournament = (req, res) =>{

    const {tournament, player} = req.params

    try {
        
    } catch (error) {
        
    }

}