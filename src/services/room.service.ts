import { RoomRepository } from '../repositories/room.repository';
import { Room, CreateRoomRequest, UpdateRoomRequest } from '../types/room.types';
import { v4 as uuidv4 } from 'uuid';

const roomRepository = new RoomRepository();

export class RoomService {

    async getAllRooms(): Promise<Room[]> {
        return await roomRepository.findAll();
    }

    async getRoomById(id: string): Promise<Room> {
        return await roomRepository.findById(id);
    }

    async createRoom(data: CreateRoomRequest): Promise<Room> {
        const id = uuidv4();
        const now = new Date();

        const room = {
            id,
            bedroomNumber: data.bedroomNumber,
            bedroomType: data.bedroomType,
            description: data.description,
            nbMaxClients: data.nbMaxClients,
            sizeM2: data.sizeM2,
            bed1: data.bed1,
            bed2: data.bed2,
            price: data.price,
            hotelName: data.hotelName,
            createdAt: now,
            updatedAt: now
        };
        await roomRepository.create(room);
        return room;
    }

    async updateRoom(id: string, data: UpdateRoomRequest): Promise<Room | null> {
        const roomToUpdate = await this.getRoomById(id);

        roomToUpdate.updatedAt = new Date();
        roomToUpdate.bedroomNumber = data.bedroomNumber;
        roomToUpdate.bedroomType = data.bedroomType;
        roomToUpdate.description = data.description;
        roomToUpdate.nbMaxClients = data.nbMaxClients;
        roomToUpdate.sizeM2 = data.sizeM2;
        roomToUpdate.bed1 = data.bed1;
        roomToUpdate.bed2 = data.bed2;
        roomToUpdate.price = data.price;
        roomToUpdate.hotelName = data.hotelName;

        await roomRepository.update(id, roomToUpdate);
        return roomToUpdate;
    }

    async deleteRoom(id: string) {
        const roomToUpdate = await this.getRoomById(id);
        await roomRepository.delete(id);
        return roomToUpdate;
    }
}

