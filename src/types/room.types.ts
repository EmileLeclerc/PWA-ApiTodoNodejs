export interface Room {
    id: string;
    bedroomNumber: number;
    bedroomType: string;
    description: string;
    nbMaxClients: number;
    sizeM2: number;
    bed1: string;
    bed2: string;
    price: number;
    hotelName: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateRoomRequest {
    id: string;
    bedroomNumber: number;
    bedroomType: string;
    description: string;
    nbMaxClients: number;
    sizeM2: number;
    bed1: string;
    bed2: string;
    price: number;
    hotelName: string;
}

export interface UpdateRoomRequest {
    id: string;
    bedroomNumber: number;
    bedroomType: string;
    description: string;
    nbMaxClients: number;
    sizeM2: number;
    bed1: string;
    bed2: string;
    price: number;
    hotelName: string;
}


export interface RoomResponse {
    id: string;
    bedroomNumber: number;
    bedroomType: string;
    description: string;
    nbMaxClients: number;
    sizeM2: number;
    bed1: string;
    bed2: string;
    price: number;
    hotelName: string;
    createdAt: Date;
    updatedAt: Date;
}