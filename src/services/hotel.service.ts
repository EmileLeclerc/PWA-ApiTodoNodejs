import { HotelRepository } from '../repositories/hotel.repository';
import { BookRoomAdminRequest, BookRoomRequest } from '../types/hotel.types';
import { Room, CreateRoomRequest, UpdateRoomRequest } from '../types/room.types';
import { v4 as uuidv4 } from 'uuid';

const hotelRepository = new HotelRepository();

export class HotelService {


    async getHotelRooms(from: string, to: string) {
        console.log("service")

        const hotelrooms = await hotelRepository.getHotelRooms(from, to);
        console.log("service2" + hotelrooms);

        return hotelrooms;
    }

    async bookRoom(roomRequest: BookRoomRequest) {
        console.log("service")

        const response = await hotelRepository.bookRoom(roomRequest);
        console.log("service2" + response);

        return response;
    }

    async bookRoomAdmin(roomRequest: BookRoomAdminRequest) {
        console.log("service")

        const response = await hotelRepository.bookRoomAdmin(roomRequest);
        console.log("service2" + response);

        return response;
    }
}

