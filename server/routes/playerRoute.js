const express = require('express');
const requireAuth = require('../middleware/requireAuth');
const playerController = require('../controller/playerController');
const router = express.Router();

// Récupérer tous les joueurs
router.get('/', requireAuth, playerController.getPlayers);
// Créer un joueur
router.post('/', requireAuth, playerController.createPlayer);
// Mettre à jour un joueur
router.patch('/:id', requireAuth, playerController.updatePlayer);
// Supprimer un joueur
router.delete('/:id', requireAuth, playerController.deletePlayer);

module.exports = router;
