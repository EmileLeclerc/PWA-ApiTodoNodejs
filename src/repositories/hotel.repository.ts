 
import { eq } from 'drizzle-orm';
import { rooms } from '../db/schema';
import { Room } from '../types/room.types';
import { db } from '../db/connection';
import NotFoundError from '../errors/NotFoundError';
import { response } from 'express';
import { BookRoomRequest } from '../types/hotel.types';

export class HotelRepository {

    async getHotelRooms(fromDate: string, toDate: string) {
        console.log("repository")
        let res: Response;

        const url = `https://api.mathismathis.world/api/bedrooms/available/quadrivago?from=${fromDate}&to=${toDate}`;
        console.log(url);
        try {
            const response = await fetch(url, {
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

    async bookRoom(roomRequest: BookRoomRequest) {
        console.log("repository")
        let res: Response;

        const url = `https://api.mathismathis.world/api/reservation/user/quadrivago`;
        console.log(url);
        try {
            const response = await fetch(url, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "app-id": "OIPIERFERJUIFHEMRF98MRF8OUI3HMFIUHEMRFUIEHMFIUERHFUER5GRTHR",
                    "client-id": "IJFORIUG498U98G45UOGIRMHELIUGMHERGUIHMREGMRIGIEMGITJHEEF"
                },
                body: JSON.stringify(roomRequest),
            });
            console.log(JSON.stringify(roomRequest))
            response.status
            const payload = await response.json()
            console.log(JSON.stringify(payload))
            return payload;
        } catch {
            throw new Error("no server connection");

        }
    }
}