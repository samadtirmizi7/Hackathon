import { Request, Response } from 'express';
import { readData, writeData, generateId } from '../utils/jsonDb';

// @desc    Get user medical records
// @route   GET /api/records
export const getRecords = async (req: Request, res: Response) => {
    const records = readData<any>('records');
    const userRecords = records.filter(r => r.user === (req as any).user._id);
    res.json(userRecords);
};

// @desc    Create new record
// @route   POST /api/records
export const createRecord = async (req: Request, res: Response) => {
    const { title, type, size, date, icon, category } = req.body;

    const records = readData<any>('records');
    const newRecord = {
        _id: generateId(),
        user: (req as any).user._id,
        title,
        type,
        size,
        date,
        icon,
        category,
        createdAt: new Date().toISOString()
    };

    records.push(newRecord);
    writeData('records', records);

    res.status(201).json(newRecord);
};
