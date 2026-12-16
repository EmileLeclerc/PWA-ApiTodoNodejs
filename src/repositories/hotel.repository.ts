 
import { response } from 'express';
import { RoomService } from '../services/room.service';
import { PaymentConfirmation } from '../types/bank.types';
import { BookRoomAdminRequest, BookRoomRequest } from '../types/hotel.types';
import { RoomRepository } from './room.repository';

const roomService = new RoomService;
export class HotelRepository {

    async getHotelRooms(fromDate: string, toDate: string) {
        let res: Response;

        const url = `https://api.mathismathis.world/api/bedrooms/available/quadrivago?from=${fromDate}&to=${toDate}`;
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
            return payload;
        } catch {
            throw new Error("no server connection");
        }
    }

    async bookRoom(roomRequest: BookRoomRequest) {
        let res: Response;

        const url = `https://api.mathismathis.world/api/reservation/user/quadrivago`;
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
            response.status
            const payload = await response.json()
            return payload;
        } catch {
            throw new Error("no server connection");

        }
    }

    async bookRoomAdmin(roomRequest: BookRoomAdminRequest) {//passer toutes les infos de la chambre pis les stocker avec le temps de debut pis de fin
        console.log("repository")
        let res: Response;

        const url = `https://api.mathismathis.world/api/reservation/admin/quadrivago`;
        console.log(url);
        try {
            const response = await fetch(url, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "app-id": "OIPIERFERJUIFHEMRF98MRF8OUI3HMFIUHEMRFUIEHMFIUERHFUER5GRTHR",
                    "client-id": "IJFORIUG498U98G45UOGIRMHELIUGMHERGUIHMREGMRIGIEMGITJHEEF",
                    "quadrivago-for-bank-app-id": "kmoIUHytrrexdcfgvHBnmKNjuicyFruitryEsDHFCGVhbjki7URYDHXvbjnkjiwOMSid",
                    "quadrivago-for-bank-client-id": "RDCVukmnfecrfgyVROOMVROOMiolmjikjuikjGFEwsfTREDFTYUiknbvfDRtyuikjnIJE"
                },
                body: JSON.stringify({ bedroomNumber: roomRequest.bedroomNumber, beginningAt: roomRequest.beginningAt, endAt: roomRequest.endAt, emailBanque: roomRequest.emailBanque, passwordBanque: roomRequest.passwordBanque }),
            });
            console.log(JSON.stringify(roomRequest))
            response.status

            roomService.createRoom(roomRequest);

            const payload = await response.json()
            console.log(JSON.stringify(payload))
            return payload;
        } catch {
            throw new Error("no server connection");

        }
    }
    async confirm(paymentConfirmation: PaymentConfirmation, transactionId: string, appId: string, clientId: string) {

        try {
            if (appId == "uiHFHUhO1AU13254O65H65h86F9HF0iuHAofAufhuHUSAOFSAHUSAOfahHASFI" && clientId == "ONONGgninsusI333UGSugigsgDSIGIU24I62U57G8BDSIGDSItuyietIUBSIUGBDSIUBDS2") {
                if (paymentConfirmation.status == "approved") {
                    console.log(JSON.stringify(paymentConfirmation))
                    console.log(paymentConfirmation.status)
                    response.status(200);
                }

                return;
            }
            else {
                response.status(400);
                return "wrong app or client id";
            }

        } catch {
            throw new Error();
        }
    }

    async fakeGetHotelRooms(fromDate: string, toDate: string) {
        try {
            const payload = [
                {
                    "id": "8da70563-f052-11f1-a828-62d4859c4070",
                    "bedroomNumber": 101,
                    "bedroomTypeId": "Chambre Confort",
                    "description": "Chambre simple, vue sur la cour",
                    "nbMaxClients": 1,
                    "sizeInMeterSquare": "15",
                    "nbBeds": 1,
                    "bed1": "Simple",
                    "bed2": null,
                    "price": "60",
                    "nomHotel": "Hotel Dumont",
                    "createdAt": "2026-12-05T02:21:17.000Z",
                    "updatedAt": "2026-12-06T19:29:09.000Z"
                },
                {
                    "id": "8da70f51-f052-11f1-a828-62d4859c4070",
                    "bedroomNumber": 102,
                    "bedroomTypeId": "Chambre Terra",
                    "description": "Chambre double standard",
                    "nbMaxClients": 2,
                    "sizeInMeterSquare": "20",
                    "nbBeds": 1,
                    "bed1": "Double",
                    "bed2": null,
                    "price": "90",
                    "nomHotel": "Hotel Dumont",
                    "createdAt": "2026-12-05T02:21:17.000Z",
                    "updatedAt": "2026-12-06T19:29:09.000Z"
                }
            ]
            return payload;
        }
        catch {
            throw new Error("no server connection");
        }
    }
}