import { Request, Response, NextFunction } from 'express';
import { BankService } from '../services/bank.service';
import { CreateRoomRequest } from '../types/room.types';
import { BankAccountRequest, PaymentConfirmation, PaymentRequest } from '../types/bank.types';

const bankService = new BankService();

export class BankController {

    register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const registerRequest: BankAccountRequest = req.body;
            const response = await bankService.register(registerRequest);

            res.json(response)

        } catch (error) {
            next(error);
        }
    }


    payment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const paymentRequest: PaymentRequest = req.body;
            const response = await bankService.payment(paymentRequest);

            res.json(response)

        } catch (error) {
            next(error);
        }
    }

    recieveConfirmation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const paymentConfirmation: PaymentConfirmation = req.body;
            const transactionId = req.params.transactionId;
            const appId = req.header("app-id")
            const clientId = req.header("client-id")
            if (typeof transactionId == 'string' && typeof clientId == 'string' && typeof appId == 'string') {
                const response = await bankService.confirm(paymentConfirmation, transactionId, appId, clientId);
                console.log(transactionId, appId, clientId)
                res.json(response)
            }
            else {
                res.status(400).json({ error: 'invalid transaction, client or app id' });
            }
        } catch (error) {
            next(error);
        }
    }
}