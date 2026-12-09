import { Request, Response, NextFunction } from 'express';
import { HotelService } from '../services/hotel.service';
import { CreateRoomRequest } from '../types/room.types';
import { BookRoomRequest } from '../types/hotel.types';

const hotelService = new HotelService();

export class HotelController {

    getHotelRooms = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            console.log("controller")
            const from = req.query.from;
            const to = req.query.to;

            console.log(from, to)
            if (!from || typeof from !== 'string' || !to || typeof to !== 'string') {
                res.status(400).json({ error: 'Invalid from/to dates' });
                return;
            }
            else {
                const rooms = await hotelService.getHotelRooms(from, to);
                console.log("controller2" + rooms)

                res.json(rooms);
            }

        } catch (error) {
            next(error);
        }
    }
    bookRoom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            console.log("controller")
            const roomRequest: BookRoomRequest = req.body;
                const response = await hotelService.bookRoom(roomRequest);
                console.log("controller2" + response)

                res.json(response)

        } catch (error) {
            next(error);
        }
    }
}