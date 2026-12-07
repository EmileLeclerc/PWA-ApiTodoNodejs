import { Router } from 'express';
import { RoomController } from '../controllers/room.controller';

export const createRoomRoutes = (): Router => {

    const roomController = new RoomController();

    const router = Router();

    router.get('/rooms', roomController.getAllRooms);
    router.get('/room/:id', roomController.getRoomById);
    router.post('/room', roomController.createRoom);
    router.patch('/room/:id', roomController.updateRoom);
    router.delete('/room/:id', roomController.deleteRoom);
    router.get('/room/:from/:to', roomController.getHotelRooms);
    return router;
};