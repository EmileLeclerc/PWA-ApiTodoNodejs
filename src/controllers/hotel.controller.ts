import { Request, Response, NextFunction } from 'express';
import { HotelService } from '../services/hotel.service';
import { CreateRoomRequest } from '../types/room.types';
import { BookRoomRequest, BookRoomAdminRequest, PaymentConfirmation } from '../types/hotel.types';

const hotelService = new HotelService();

export class HotelController {

    getHotelRooms = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const from = req.query.from;
            const to = req.query.to;

            if (!from || typeof from !== 'string' || !to || typeof to !== 'string') {
                res.status(400).json({ error: 'Invalid from/to dates' });
                return;
            }
            else {
                const rooms = await hotelService.getHotelRooms(from, to);

                res.json(rooms);
            }

        } catch (error) {
            next(error);
        }
    }
    bookRoom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const roomRequest: BookRoomRequest = req.body;
                const response = await hotelService.bookRoom(roomRequest);

                res.json(response)

        } catch (error) {
            next(error);
        }
    }
    bookRoomAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const roomRequest: BookRoomAdminRequest = req.body;
            const response = await hotelService.bookRoomAdmin(roomRequest);

            res.json(response)

        } catch (error) {
            next(error);
        }
    }
    confirm = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const paymentConfirmation: PaymentConfirmation = req.body;
            const transactionId = req.params.transactionId;
            const appId = req.header("app-id")
            const clientId = req.header("client-id")
            if (typeof transactionId == 'string' && typeof clientId == 'string' && typeof appId == 'string') {
                const response = await hotelService.confirm(paymentConfirmation, transactionId, appId, clientId);
                console.log(transactionId, appId, clientId)
                res.json(response)
            }
            else {
                res.status(400).json({ error: 'invalid transaction, client or app id' });
            }
        } catch (error) {
            next(error);
        }
    }
}