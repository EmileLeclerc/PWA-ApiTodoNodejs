import { eq } from 'drizzle-orm';
import { rooms } from '../db/schema';
import { Room } from '../types/room.types';
import { db } from '../db/connection';
import NotFoundError from '../errors/NotFoundError';
import { response } from 'express';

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


    async delete(id: string): Promise<void> {
        await this.findById(id);
        await db.delete(rooms).where(eq(rooms.id, id));
    }

    async update(id: string, room: Partial<Room>): Promise<Room> {
        await this.findById(id);
        await db.update(rooms).set(room).where(eq(rooms.id, id));
        return this.findById(id) as Promise<Room>;
    }

    async getHotelRooms(fromDate: string, toDate: string) {
        console.log("repository")
        let res: Response;

        const url = `https://api.mathismathis.world/api/bedrooms/available/quadrivago?from=${fromDate}&to=${toDate}`;
        console.log(url);
        try {
            const response = await fetch(url,{
                method: "GET",
                
                headers: {
                    "Content-Type": "application/json",
                    "app-id": "OIPIERFERJUIFHEMRF98MRF8OUI3HMFIUHEMRFUIEHMFIUERHFUER5GRTHR",
                    "client-id": "IJFORIUG498U98G45UOGIRMHELIUGMHERGUIHMREGMRIGIEMGITJHEEF"
                },
            });
            response.status
            const payload = await response.json()
            console.log(JSON.stringify(payload))
            return payload;
        } catch {
            throw new Error("no server connection");

        }
        
    }

    async payment() {

    }

    private mapToRoom(row: any): Room {
        return {
          id : row.id,
          bedroomNumber : row.bedroomNumber,
          bedroomTypeId : row.bedroomTypeId,
          description : row.description,
          nbMaxClients : row.nbMaxClients,
          sizeInMeterSquare: row.sizeInMeterSquare,
          nbBeds : row.nbBeds,  
          bed1 : row.bed1,
          bed2 : row.bed2,
          price : row.price,
          nomHotel : row.nomHotel,
          createdAt : row.createdAt,
          updatedAt : row.updatedAt
        };
    }
}