export interface BookRoomRequest {
    bedroomNumber: number;
    beginningAt: string;
    endAt: string;
    firstName: string;
    lastName: string;
    nbClients: number
}

export interface BookRoomAdminRequest {
    bedroomNumber: number;
    beginningAt: string;
    endAt: string;
    emailBanque: string;
    passwordBanque: string
}

export interface PaymentConfirmation {
    status: string;
}