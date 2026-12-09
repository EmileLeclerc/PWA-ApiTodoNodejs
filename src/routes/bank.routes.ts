import { Router } from 'express';
import { BankController } from '../controllers/bank.controller';

export const createBankRoutes = (): Router => {

    const bankController = new BankController();

    const router = Router();

    router.post("/bank/register", bankController.register);
    router.post("/bank/payment", bankController.payment);
    router.post("/transaction/:transactionId/completed", bankController.recieveConfirmation);
    return router;
};