import { Request, Response, NextFunction } from 'express';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    // Simulate JWT check
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer fake-jwt-token-')) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    // Extract userId from token
    req.userId = parseInt(authHeader.replace('Bearer fake-jwt-token-', ''));
    next();
};