import { StatusCodes } from 'http-status-codes';
import { getUploadedText } from '../../../utils/ingest-text.js';
import { ingestMysqlService } from '../service/mysql.service.js';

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