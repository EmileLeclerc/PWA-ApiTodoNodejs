import { BankRepository } from '../repositories/bank.repository';
import { BankAccountRequest, PaymentConfirmation, PaymentRequest } from '../types/bank.types';
import { Room, CreateRoomRequest, UpdateRoomRequest } from '../types/room.types';
import { v4 as uuidv4 } from 'uuid';

const bankRepository = new BankRepository();

export class BankService {
    async register(registerRequest: BankAccountRequest) {
        const response = await bankRepository.register(registerRequest);
        return response;
    }
    async payment(paymentRequest: PaymentRequest) {
        const response = await bankRepository.payment(paymentRequest);
        return response;
    }
    async confirm(paymentConfirmation: PaymentConfirmation, transactionId: string, appId: string, clientId: string) {
        const response = await bankRepository.confirm(paymentConfirmation, transactionId, appId, clientId);
        return response;
    }
}

