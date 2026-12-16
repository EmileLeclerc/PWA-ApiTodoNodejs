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
            bedroomTypeId: data.bedroomTypeId,
            description: data.description,
            nbMaxClients: data.nbMaxClients,
            sizeInMeterSquare: data.sizeInMeterSquare,
            nbBeds: data.nbBeds,
            bed1: data.bed1,
            bed2: data.bed2,
            price: data.price,
            nomHotel: data.nomHotel,
            beginningAt: data.beginningAt,
            endAt: data.endAt,
            createdAt: now,
            updatedAt: now
        };
        await roomRepository.create(room);
        return room;
    }

    async updateRoom(id: string, data: UpdateRoomRequest): Promise<Room | null> {
        const roomToUpdate = await this.getRoomById(id);

        roomToUpdate.bedroomNumber = data.bedroomNumber;
        roomToUpdate.bedroomTypeId = data.bedroomTypeId;
        roomToUpdate.description = data.description;
        roomToUpdate.nbMaxClients = data.nbMaxClients;
        roomToUpdate.sizeInMeterSquare = data.sizeInMeterSquare;
        roomToUpdate.nbBeds = data.nbBeds;
        roomToUpdate.bed1 = data.bed1;
        roomToUpdate.bed2 = data.bed2;
        roomToUpdate.price = data.price;
        roomToUpdate.beginningAt = data.beginningAt;
        roomToUpdate.endAt = data.endAt;
        roomToUpdate.nomHotel = data.nomHotel;
        roomToUpdate.updatedAt = new Date();

        await roomRepository.update(id, roomToUpdate);
        return roomToUpdate;
    }

    async deleteRoom(id: string) {
        const roomToUpdate = await this.getRoomById(id);
        await roomRepository.delete(id);
        return roomToUpdate;
    }

}

