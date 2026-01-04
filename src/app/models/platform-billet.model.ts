import { PlatformBilletBankData } from './platform-billet-bank-data.model';
import { User } from './user.model';

export class PlatformBillet{
    ourNumber: number;
    value: number;
    dueDate: Date;
    created: Date;
    payDay: Date;
    paid: boolean;
    idPlatformBilletBankData: PlatformBilletBankData;
    idUser: User;
}
