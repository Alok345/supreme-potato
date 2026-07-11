import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/authService';

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, password, role_id } = req.body;
        const user = await authService.registerUser({ name, email, password, role_id });
        res.status(201).json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        const { user, token } = await authService.loginUser(email, password);
        res.status(200).json({ success: true, data: { user, token } });
    } catch (error) {
        next(error);
    }
};

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Implementation will require authentication middleware which we will build later
        res.status(200).json({ success: true, message: "Will return current user profile" });
    } catch (error) {
        next(error);
    }
};
