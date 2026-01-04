import { UserProfile } from './user-profile.model';
import { Address } from './address.model';
import { Broker } from './broker.model';
import { UserSpouseType } from './user-spouse-type.model';
import { UserSpouse } from './user-spouse.model';
import { UserBankData } from './user-bank-data.model';


export class User{
    id: number;
    socialSecurityNumber: number;
    name: String;
    lastName: String;
    password: String;
    eMail: String;
    ddi: number;
    ddd: number;
    mobileNumber: number;
    identityCard: String;
    dateOfBirth: Date;
    idUserProfile: number;
    idAddress: number;
    brokerRegistrationNumber: number;
    idUserSpouseType: number;
    userSpouseSocialSecurityNumber: number;
    idUserBankData: number;
    idUser: number;
    socialLoginAuthorizationCode: string;
    iddefailtTransaction: number;
    nationality:string;
    userProfile: UserProfile;
    address: Address;
    broker:Broker;
    userSpouseType:UserSpouseType;
    userSpouse:UserSpouse;    
    userBankData:UserBankData;
    fatherName: string;
    motherName: string;
}
