import { User } from './user.model';
import { Patrimony } from './patrimony.model';
import { PatrimonyAcquirerType } from './patrimony-acquirer-type.model';
import { PatrimonyTransmitterType } from './patrimony-transmitter-type.model';
import { Registry } from './registry.model';

export class Transaction{
    id: number;
    date: Date;
    idUser: number;
    seller: number;
    patrimonyMunicipalRegistration: string;
    patrimony: Patrimony;
    idPatrimonyAcquirerType: number;
    idPatrimonyTransmitterType: number;
    idRegistry: number;
    patrimonyAcquirerType: PatrimonyAcquirerType;
    patrimonyTransmitterType: PatrimonyTransmitterType;
    registry: Registry;
    user: User;
    user_Seller: User;
    signal: number;
    promiseVoucher: string;
    promiseVoucher_FileName: string;
    certificateVoucher: string;
    certificateVoucher_FileName: string;
    iddraft: string;
    keyDelivery: string;
    contractToken: string;
    idPatrimony: number;
}
