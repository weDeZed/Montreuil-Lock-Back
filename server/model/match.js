const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  teamA: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
  teamB: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
  teamAPlayers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Player" }],
  teamBPlayers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Player" }],
  scoreA: { type: Number, default: 0 },
  scoreB: { type: Number, default: 0 },
  status: { type: String, enum: ["en cours", "termine"], default: "en cours" },
  events: [
    {
      player: { type: mongoose.Schema.Types.ObjectId, ref: "Player" },
      team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
      type: { type: String, enum: ["but", "assist"] },
      minute: Number,
      value: { type: Number, default: 1 }, // nombre de buts ou passes
      assist: { type: mongoose.Schema.Types.ObjectId, ref: "Player" }, // optionnel pour les buts
    },
  ],
  winner: { type: mongoose.Schema.Types.ObjectId, ref: "Team" }, // équipe gagnante ou null si égalité
});

module.exports = mongoose.model("Match", matchSchema);
