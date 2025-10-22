const express = require('express');
const requireAuth = require('../middleware/requireAuth');
const teamController = require('../controller/teamController');
const router = express.Router();

// Récupérer toutes les équipes
router.get('/', requireAuth, teamController.getTeams);
// Créer une équipe
router.post('/', requireAuth, teamController.createTeam);
// Mettre à jour une équipe
router.patch('/:id', requireAuth, teamController.updateTeam);
// Supprimer une équipe
router.delete('/:id', requireAuth, teamController.deleteTeam);

module.exports = router;
