import { Request, Response } from 'express';
import { readData, writeData, generateId } from '../utils/jsonDb';

// @desc    Get user appointments
// @route   GET /api/appointments
export const getAppointments = async (req: Request, res: Response) => {
    const appointments = readData<any>('appointments');
    const userAppointments = appointments.filter(a => a.user === (req as any).user._id);
    res.json(userAppointments);
};

// @desc    Create new appointment
// @route   POST /api/appointments
export const createAppointment = async (req: Request, res: Response) => {
    const { doctorName, specialty, date, time, visitType } = req.body;

    const appointments = readData<any>('appointments');
    const newAppointment = {
        _id: generateId(),
        user: (req as any).user._id,
        doctorName,
        specialty,
        date,
        time,
        visitType,
        status: 'Upcoming',
        createdAt: new Date().toISOString()
    };

    appointments.push(newAppointment);
    writeData('appointments', appointments);

    res.status(201).json(newAppointment);
};
