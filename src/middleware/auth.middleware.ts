import { Request, Response, NextFunction } from 'express';

const auth = (req, res, next) => {
    console.log("session.object ", req.session);
    next();
};

export default auth;