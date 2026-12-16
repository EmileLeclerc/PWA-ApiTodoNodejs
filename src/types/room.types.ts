export interface Room {
    id: string;
    bedroomNumber: number;
    bedroomTypeId: string;
    description: string;
    nbMaxClients: number;
    sizeInMeterSquare: number;
    nbBeds: number;
    bed1: string;
    bed2: string;
    price: number;
    nomHotel: string;
    beginningAt: string;
    endAt: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateRoomRequest {
    id: string;
    bedroomNumber: number;
    bedroomTypeId: string;
    description: string;
    nbMaxClients: number;
    sizeInMeterSquare: number;
    nbBeds: number;
    bed1: string;
    bed2: string;
    price: number;
    nomHotel: string;
    beginningAt: string;
    endAt: string;
}

export interface UpdateRoomRequest {
    id: string;
    bedroomNumber: number;
    bedroomTypeId: string;
    description: string;
    nbMaxClients: number;
    sizeInMeterSquare: number;
    nbBeds: number;
    bed1: string;
    bed2: string;
    price: number;
    nomHotel: string;
    beginningAt: string;
    endAt: string;
}


export interface RoomResponse {
    id: string;
    bedroomNumber: number;
    bedrooTypeId: string;
    description: string;
    nbMaxClients: number;
    sizeInMeterSquare: number;
    nbBeds: number;
    bed1: string;
    bed2: string;
    price: number;
    nomHotel: string;
    beginningAt: string;
    endAt: string;
    createdAt: Date;
    updatedAt: Date;
}