import Player from "../models/player.js";

export async function getPlayer(req, res) {
  try {
    const player = await Player.find().sort({ createdAt: -1 });
    res.status(200).json(player);
  } catch (error) {
    console.error('Error fetching player data:', error);
    res.status(500).json({ message: error.message });
  }
}

export async function getPlayerById(req, res) {
  const { id } = req.params;

  try {
    const player = await Player.findById(id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.status(200).json(player);
  } catch (error) {
    console.error('Error fetching player data:', error);
    res.status(404).json({ message: error.message });
  }
}

export async function createPlayer(req, res) {
  const { nickname, skill_level, games_played, wins, status, in_game, in_tournament } = req.body;

  try {
    const newPlayer = new Player({ nickname, skill_level, games_played, wins, status, in_game, in_tournament });
    await newPlayer.save();
    res.status(201).json(newPlayer);
  } catch (error) {
    console.error('Error creating player:', error);
    res.status(500).json({ message: error.message });
  }
}

export async function updatePlayer(req, res) {
  const { id } = req.params;
  const { nickname, skill_level, games_played, wins, status, in_game, in_tournament } = req.body;

  try {
    await Player.findByIdAndUpdate(req.params.id, { nickname, skill_level, games_played, wins, status, in_game, in_tournament });
    const updatedPlayer = await Player.findById(req.params.id);
    res.status(200).json(updatedPlayer);
  } catch (error) {
    console.error('Error updating player:', error);
    res.status(500).json({ message: error.message });
  }
}

export async function deletePlayer(req, res) {
  const { id } =  req.params;

  try {
    const deletedPlayer = await Player.findByIdAndDelete(req.params.id);
    res.status(200).json( {message: 'Player deleted successfully'} );
  } catch (error) {
    console.error('Error deleting player:', error);
    res.status(500).json({ message: error.message });
  }
}
