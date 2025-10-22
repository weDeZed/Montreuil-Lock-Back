const Match = require('../model/match');

exports.getMatches = async (req, res) => {
    try {
        const matches = await Match.find()
            .populate('teamA')
            .populate('teamB')
            .populate('teamAPlayers')
            .populate('teamBPlayers')
            .populate('events.player')
            .populate('events.assist')
            .populate('events.team');
        res.json(matches);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Récupérer un match par son ID
exports.getMatch = async (req, res) => {
    try {
        const match = await Match.findById(req.params.id)
            .populate('teamA')
            .populate('teamB')
            .populate('teamAPlayers')
            .populate('teamBPlayers')
            .populate('events.player')
            .populate('events.assist')
            .populate('events.team');
        if (!match) return res.status(404).json({ error: 'Match not found' });
        res.json(match);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createMatch = async (req, res) => {
    try {
        const { date, teamAPlayers, teamBPlayers } = req.body;
        if (!date || !teamAPlayers || !teamBPlayers || teamAPlayers.length !== 11 || teamBPlayers.length !== 11) {
            return res.status(400).json({ error: 'Il faut 11 joueurs par équipe.' });
        }
        // Création des équipes en base
        const Team = require('../model/team');
        const teamAObj = await Team.create({ name: `Équipe 1 - ${date}`, players: teamAPlayers });
        const teamBObj = await Team.create({ name: `Équipe 2 - ${date}`, players: teamBPlayers });
        // Création du match avec les ObjectId des équipes
        const match = new Match({
            date,
            teamA: teamAObj._id,
            teamB: teamBObj._id,
            teamAPlayers,
            teamBPlayers,
            status: 'en cours',
        });
        await match.save();
        res.status(201).json(match);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};
// Terminer un match et saisir les événements (buts/passes)
exports.finishMatch = async (req, res) => {
    try {
        const { id } = req.params;
        const { events } = req.body; // [{player, team, type, minute, valuFe, assist}]
        if (!events || !Array.isArray(events)) {
            return res.status(400).json({ error: 'Événements manquants' });
        }
        // Récupérer le match pour avoir les équipes
        const matchDoc = await Match.findById(id);
        if (!matchDoc) return res.status(404).json({ error: 'Match not found' });
        const teamAId = matchDoc.teamA.toString();
        const teamBId = matchDoc.teamB.toString();
        // Calcul du score
        let scoreA = 0, scoreB = 0;
        events.forEach(ev => {
            if (ev.type === 'but') {
                if (ev.team.toString() === teamAId) scoreA += Number(ev.value) || 1;
                else if (ev.team.toString() === teamBId) scoreB += Number(ev.value) || 1;
            }
        });
        // Détermination du vainqueur
        let winner = null;
        if (scoreA > scoreB) winner = teamAId;
        else if (scoreB > scoreA) winner = teamBId;
        // Mise à jour du match
        const match = await Match.findByIdAndUpdate(id, {
            status: 'termine',
            events,
            scoreA,
            scoreB,
            winner,
        }, { new: true });
        res.json(match);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.updateMatch = async (req, res) => {
    try {
        const { id } = req.params;
        const update = req.body;
        const match = await Match.findByIdAndUpdate(id, update, { new: true });
        if (!match) return res.status(404).json({ error: 'Match not found' });
        res.json(match);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.deleteMatch = async (req, res) => {
    try {
        const { id } = req.params;
        const match = await Match.findByIdAndDelete(id);
        if (!match) return res.status(404).json({ error: 'Match not found' });
        res.json({ message: 'Match deleted' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};
