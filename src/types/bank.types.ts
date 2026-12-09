export interface BankAccountRequest {
    email: number;
    password: string;
    firstName: string;
    lastName: string;
}

export interface PaymentRequest {
    amount: number;
    email: string;
    password: string
}
export interface PaymentConfirmation {
    status: string;
}