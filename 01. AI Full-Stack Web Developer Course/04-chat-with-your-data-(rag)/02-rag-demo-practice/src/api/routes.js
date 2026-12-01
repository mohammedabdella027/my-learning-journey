import express from 'express';
import chromaDbRoutes from './chroma-db/routes/chroma-db.routes.js';
import mysqlRoutes from './mysql/routes/mysql.routes.js';

export const mainRouter = express.Router();

mainRouter.use('/mysql', mysqlRoutes);

mainRouter.use('/chroma-db', chromaDbRoutes);