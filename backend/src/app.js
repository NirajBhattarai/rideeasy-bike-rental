const express = require('express');
const swaggerUi = require('swagger-ui-express');
const openapi = require('./openapi.json');
const authRoutes = require('./routes/auth');
const bikeRoutes = require('./routes/bikes');
const categoryRoutes = require('./routes/categories');
const reservationRoutes = require('./routes/reservations');
const { errorHandler, notFound } = require('./middleware/errors');

// db is anything with query() and connect(): a pg Pool in production, pg-mem in tests.
function createApp({ db }) {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapi));
  app.use('/api/auth', authRoutes(db));
  app.use('/api/bikes', bikeRoutes(db));
  app.use('/api/categories', categoryRoutes(db));
  app.use('/api/reservations', reservationRoutes(db));

  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };
