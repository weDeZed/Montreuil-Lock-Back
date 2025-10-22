const express = require('express');
const visiteurCtrl = require('../controller/visiteurController');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();
/**
 * @swagger
 * /visiteurs:
 *   get:
 *     summary: Récupère la liste des visiteurs
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Visiteurs
 *     responses:
 *       200:
 *         description: Liste des visiteurs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Visitor'
 *       401:
 *         description: Non autorisé
 */
router.get('/', requireAuth, visiteurCtrl.getAllVisiteurs);
module.exports = router;
