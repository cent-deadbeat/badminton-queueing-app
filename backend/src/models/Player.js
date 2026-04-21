import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
    nickname: {
        type: String,
        required: true
    },
    skill_level: {
        type: Number,
        required: true
    },
    games_played: {
        type: Number,
        required: true,
        default: 0
    },
    wins: {
        type: Number,
        required: true,
        default: 0
    },
    status: {
        type: String,
        enum: ['Playing', 'Waiting', 'Away'],
        default: 'Away'
    },
    in_game:{
        type: Boolean,
        required: true,
        default: false
    },
    in_tournament: {
        type: String,
        required: false, // this cannot be true if you have a default of ''
        default: '' // in_tournament = tournament_id || !in_tournament = ""
    }
}, { timestamps: true });

const Player = mongoose.model('Player', playerSchema);
export default Player;