const Player = require('../model/player');
const Team = require('../model/team');
const Match = require('../model/match');

// Statistiques globales
exports.getStats = async (req, res) => {
  try {
    const playersCount = await Player.countDocuments();
    const teamsCount = await Team.countDocuments();
    const matchesCount = await Match.countDocuments();

    // Récupérer tous les matchs terminés
    const matches = await Match.find({ status: 'termine' }).populate('events.player').populate('events.team');

    // Stats joueurs
      const playerStats = {};
      const playerMatchCount = {};
      matches.forEach(match => {
        const playersInMatch = new Set();
        match.events.forEach(ev => {
          if (!ev.player || !ev.type) return;
          const pid = ev.player._id ? ev.player._id.toString() : ev.player.toString();
          playersInMatch.add(pid);
          if (!playerStats[pid]) {
            playerStats[pid] = {
              player: ev.player,
              buts: 0,
              passes: 0,
              matchs: 0,
            };
          }
          if (ev.type === 'but') playerStats[pid].buts += Number(ev.value) || 0;
          if (ev.type === 'assist') playerStats[pid].passes += Number(ev.value) || 0;
        });
        // Pour chaque joueur ayant participé à ce match, incrémenter son compteur de matchs
        playersInMatch.forEach(pid => {
          if (!playerStats[pid]) return;
          playerStats[pid].matchs += 1;
        });
      });

    // Classement buteurs/passeurs
    const topScorers = Object.values(playerStats).sort((a, b) => b.buts - a.buts).slice(0, 10);
    const topAssists = Object.values(playerStats).sort((a, b) => b.passes - a.passes).slice(0, 10);

    // Classement équipes (exemple: par nombre de victoires ou points)
    const teamRanking = await Team.find().sort({ points: -1 }).select('name points');

    res.json({
      playersCount,
      teamsCount,
      matchesCount,
      topScorers,
      topAssists,
      playerStats,
      teamRanking,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
