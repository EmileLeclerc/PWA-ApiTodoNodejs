
import { eq } from 'drizzle-orm';
import { rooms } from '../db/schema';
import { Room } from '../types/room.types';
import { db } from '../db/connection';
import NotFoundError from '../errors/NotFoundError';
import { response } from 'express';
import { BankAccountRequest, PaymentConfirmation, PaymentRequest } from '../types/bank.types';

export class BankRepository {

    async register(registerRequest: BankAccountRequest) {
        console.log("repository")
        let res: Response;

        const url = `https://bank.jhinsama.com/api/auth/register`;
        console.log(url);
        try {
            const response = await fetch(url, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "app-id": "kmoIUHytrrexdcfgvHBnmKNjuicyFruitryEsDHFCGVhbjki7URYDHXvbjnkjiwOMSid",
                    "client-id": "RDCVukmnfecrfgyVROOMVROOMiolmjikjuikjGFEwsfTREDFTYUiknbvfDRtyuikjnIJE",
                },
                body: JSON.stringify(registerRequest),
            });
            console.log(JSON.stringify(registerRequest))
            response.status
            const payload = await response.json()
            console.log(JSON.stringify(payload))
            return payload;
        } catch {
            throw new Error("no server connection");
        }
    }


    async payment(paymentRequest: PaymentRequest) {
        console.log("repository")
        let res: Response;

        const url = `https://bank.jhinsama.com/api/transactions/payment`;
        console.log(url);
        try {
            const response = await fetch(url, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "app-id": "kmoIUHytrrexdcfgvHBnmKNjuicyFruitryEsDHFCGVhbjki7URYDHXvbjnkjiwOMSid",
                    "client-id": "RDCVukmnfecrfgyVROOMVROOMiolmjikjuikjGFEwsfTREDFTYUiknbvfDRtyuikjnIJE",
                },
                body: JSON.stringify(paymentRequest),
            });
            console.log(JSON.stringify(paymentRequest))
            response.status
            const payload = await response.json()
            console.log(JSON.stringify(payload))
            return payload;
        } catch {
            throw new Error("no server connection");
        }
    }
    async confirm(paymentConfirmation: PaymentConfirmation, transactionId: string, appId: string, clientId: string) {

        try {
            if (appId == "JNWFBIJEWBFJDSBCJDSBDSHKJBDKSJB843UR984YF9845FUM498FUFEFERFE" && clientId == "FIEROIERUHMFORIUHMFERIUHMF9M438U9483UM4F3MFOJLKSDDREGREGR") {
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
}