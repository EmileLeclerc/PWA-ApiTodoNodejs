import { HotelRepository } from '../repositories/hotel.repository';
import { BookRoomAdminRequest, BookRoomRequest } from '../types/hotel.types';
import { Room, CreateRoomRequest, UpdateRoomRequest } from '../types/room.types';
import { v4 as uuidv4 } from 'uuid';

const hotelRepository = new HotelRepository();

export class HotelService {


    async getHotelRooms(from: string, to: string) {

        const hotelrooms = await hotelRepository.getHotelRooms(from, to);

        return hotelrooms;
    }

    async bookRoom(roomRequest: BookRoomRequest) {

        const response = await hotelRepository.bookRoom(roomRequest);

        return response;
    }

    async bookRoomAdmin(roomRequest: BookRoomAdminRequest) {

        const response = await hotelRepository.bookRoomAdmin(roomRequest);

        return response;
    }
}

