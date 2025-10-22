const express = require('express');
const requireAuth = require('../middleware/requireAuth');
const matchController = require('../controller/matchController');
const router = express.Router();

// Récupérer tous les matchs
router.get('/', requireAuth, matchController.getMatches);
// Récupérer un match par son ID
router.get('/:id', requireAuth, matchController.getMatch);
// Créer un match
router.post('/', requireAuth, matchController.createMatch);
// Mettre à jour un match
router.patch('/:id', requireAuth, matchController.updateMatch);
// Terminer un match et saisir les événements
router.patch('/:id/finish', requireAuth, matchController.finishMatch);
// Supprimer un match
router.delete('/:id', requireAuth, matchController.deleteMatch);

module.exports = router;
