import { Request, Response, NextFunction } from 'express';
import { RoomService } from '../services/room.service';
import { CreateRoomRequest } from '../types/room.types';

const roomService = new RoomService();

export class RoomController {

    getAllRooms = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const rooms = await roomService.getAllRooms();
            res.json(rooms);
        } catch (error) {
            next(error);
        }
    };

    getRoomById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params;
            if (!id || typeof id !== 'string') {
                res.status(400).json({ error: 'Invalid room ID' });
                return;
            }
            const room = await roomService.getRoomById(id);
            res.json(room);
        } catch (error) {
            next(error);
        }
    };

    createRoom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const roomRequest: CreateRoomRequest = req.body;
        try {
            const room = await roomService.createRoom(roomRequest);
            res.status(201).json(room);
        } catch (error) {
            next(error);
        }
    };

    updateRoom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const id = req.params.id;
            if (!id || typeof id !== 'string') {
                res.status(400).json({ error: 'Invalid room ID' });
                return;
            }

            const updatedRoom = await roomService.updateRoom(id, req.body);
            res.json(updatedRoom);
        } catch (error) {
            next(error);
        }
    }

    deleteRoom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const id = req.params.id;
            if (!id || typeof id !== 'string') {
                res.status(400).json({ error: 'Invalid room ID' });
                return;
            }
            const deleted = await roomService.deleteRoom(id);
            res.status(204).send();
        } catch (error) {
            next(error);
        }
    }

    getHotelRooms = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            console.log("controller")
            const  from = req.query.from;
            const to = req.query.to;

            console.log(from, to)
            if (!from || typeof from !== 'string' || !to || typeof to !== 'string') {
                res.status(400).json({ error: 'Invalid from/to dates' });
                return;
            }
            else {
                const rooms = await roomService.getHotelRooms(from, to);
                console.log("controller2" + rooms)

                res.json(rooms);
            }

        } catch(error) {
            next(error);
        }
    }
}