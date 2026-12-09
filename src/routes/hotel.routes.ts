import { Router } from 'express';
import { HotelController } from '../controllers/hotel.controller';

export const createHotelRoutes = (): Router => {

    const hotelController = new HotelController();

    const router = Router();

    router.get("/hotel", hotelController.getHotelRooms);
    return router;
};