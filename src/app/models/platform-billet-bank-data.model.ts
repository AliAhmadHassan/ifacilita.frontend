import { Bank } from './bank.model';

export class PlatformBilletBankData{
    id: number;
    agency: number;
    account: number;
    accountDigit: number;
    transferorAccount: number;
    localToPay: String;
    bankId: Bank;
}
