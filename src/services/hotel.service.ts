import { HotelRepository } from '../repositories/hotel.repository';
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

}

