import { eq } from 'drizzle-orm';
import { rooms } from '../db/schema';
import { Room } from '../types/room.types';
import { db } from '../db/connection';
import NotFoundError from '../errors/NotFoundError';

export class RoomRepository {

    async findAll(): Promise<Room[]> {
        const result = await db.select().from(rooms).orderBy(rooms.createdAt);
        return result.map(this.mapToRoom);
    }

    async findById(id: string): Promise<Room> {
        const result = await db.select().from(rooms).where(eq(rooms.id, id)).limit(1);
        if (result.length === 0) {
            throw new NotFoundError('Invalid room ID');
        }
        return this.mapToRoom(result[0]);
    }

    async create(room: Room): Promise<Room> {
        await db.insert(rooms).values(room);

        const result = await this.findById(room.id);
        if (!result) {
            throw new NotFoundError('Invalid room ID');
        }
        return result;
    }

    async recieveRoomFromHotel(room: Room): Promise<Room> {//no this isnt real yet
        await db.insert(rooms).values(room);

        const result = await this.findById(room.id);
        if (!result) {
            throw new NotFoundError('Invalid room ID');
        }
        return result;
    }

    async delete(id: string): Promise<void> {
        await this.findById(id);
        await db.delete(rooms).where(eq(rooms.id, id));
    }

    async update(id: string, room: Partial<Room>): Promise<Room> {
        await this.findById(id);
        await db.update(rooms).set(room).where(eq(rooms.id, id));
        return this.findById(id) as Promise<Room>;
    }

    private mapToRoom(row: any): Room {
        return {
          id : row.id,
          bedroomNumber : row.bedroomNumber,
          bedroomType : row.bedroomType,
          description : row.description,
          nbMaxClients : row.nbMaxClients,
          sizeM2 : row.sizeM2,
          bed1 : row.bed1,
          bed2 : row.bed2,
          price : row.price,
          hotelName : row.hotelName,
          createdAt : row.createdAt,
          updatedAt : row.updatedAt
        };
    }
}