import Player from "../model/playerSchema.js";

export const createPlayer = async (req, res) => {
  const { name, email, country } = req.body;

  if (!name || !email || !country) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const player = await Player.findOne({ email });

    if (player) {
      return res.status(409).json({ message: "Player already exists." });
    }

    const newPlayer = new Player({ name, email, country });
    await newPlayer.save();

    return res.status(201).json({ message: "Player created successfully", player:newPlayer });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
