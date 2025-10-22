const express = require('express');
const db = require('./db/connexion.js');
const visiteurRouter = require('./routes/visiteurRoute.js');
const authRoute = require('./routes/authRoute');
const teamRoute = require('./routes/teamRoute');
const playerRoute = require('./routes/playerRoute');
const path = require('path');
const cors = require('cors');
const matchRoute = require('./routes/matchRoute');
const statsRoute = require('./routes/statsRoute');
const { swaggerUi, swaggerSpec } = require('./swagger');


require('dotenv').config({
  path: path.join(__dirname, '.env'),
});
db();

const app = express();
app.use(cors());

const port = 3000;

app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/auth', authRoute);
app.use('/visiteurs', visiteurRouter);
app.use('/team', teamRoute);
app.use('/player', playerRoute);
app.use('/match', matchRoute);
app.use('/stats', statsRoute);

// Port Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API listening on http://0.0.0.0:${PORT}`);
});