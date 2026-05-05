import express from 'express';
import { getPlayer, getPlayerById, createPlayer, updatePlayer, deletePlayer } from '../controllers/playerController.js';

const playerRouter = express.Router();

playerRouter.get('/', getPlayer);
playerRouter.get('/:id', getPlayerById);
playerRouter.post('/', createPlayer);
playerRouter.put('/:id', updatePlayer);
playerRouter.delete('/:id', deletePlayer);

export default playerRouter;