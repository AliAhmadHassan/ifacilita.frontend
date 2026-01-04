import { Transaction } from './transaction.model';
import { User } from './user.model';
export class Historic{
    id: number;
    description: string;
    iduser: number;
    created: Date;
    idtransaction: number;
    user: User;
    transaction: Transaction;
    topic: string;
}