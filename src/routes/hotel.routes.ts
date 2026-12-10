import { Router } from 'express';
import { HotelController } from '../controllers/hotel.controller';

export const createHotelRoutes = (): Router => {

    const hotelController = new HotelController();

    const router = Router();

    router.get("/hotel", hotelController.getHotelRooms);
    router.post("/hotel/book", hotelController.bookRoom);
    router.post("/hotel/bookadmin", hotelController.bookRoomAdmin)
    router.post("/:transactionId", hotelController.confirm) //this one needs to be last
    return router;
};