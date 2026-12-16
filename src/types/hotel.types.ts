export interface BookRoomRequest {
    bedroomNumber: number;
    beginningAt: string;
    endAt: string;
    firstName: string;
    lastName: string;
    nbClients: number
}

export interface BookRoomAdminRequest {
    beginningAt: string;
    endAt: string;
    emailBanque: string;
    passwordBanque: string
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
    createdAt: Date;
    updatedAt: Date;
}

export interface PaymentConfirmation {
    status: string;
}