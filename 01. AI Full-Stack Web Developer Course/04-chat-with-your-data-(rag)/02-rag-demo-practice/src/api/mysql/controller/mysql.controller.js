import { StatusCodes } from 'http-status-codes';
import { getUploadedText } from '../../../utils/ingest-text.js';
import { 
    ingestMysqlService, 
    queryMysqlService
} from '../service/mysql.service.js';

export const postMysqlController = async (req, res, next) => {
    try {
        const text = getUploadedText(req);

        const result = await ingestMysqlService(text);

        res.status(StatusCodes.CREATED).json({
            success: true,
            message: 'Documents chunked, embeded, and stored in mysql',
            data: result,
        })
    } catch (error) {
        next(error);
    }
};

export const getMysqlController = async (req, res, next) => {
    try {
        const { question } = req.query;
        const result = await queryMysqlService(question);

        res.status(StatusCodes.OK).json({
            success: true,
            message: 'Query answered successfully.',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};