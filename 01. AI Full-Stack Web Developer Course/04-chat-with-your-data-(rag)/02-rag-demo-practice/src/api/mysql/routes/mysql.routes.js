import express from 'express';
import { handleTextUpload } from '../../../middleware/upload.js';
import { queryAssistantValidation } from '../../shared/validation/rag.validation.js';
import { 
    getMysqlController,
    postMysqlController
} from '../controller/mysql.controller.js';

const mysqlRoutes = express.Router();

// POST: /api/mysql
mysqlRoutes.post('/', handleTextUpload, postMysqlController);

// GET: /api/mysql
mysqlRoutes.get('/', queryAssistantValidation, getMysqlController);

export default mysqlRoutes;