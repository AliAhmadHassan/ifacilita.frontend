import { Address } from "./address.model";

export class Patrimony {
  id: number;
  municipalRegistration: string;
  registration: String;
  bedrooms: number;
  maidsRoom: boolean;
  numberOfCarSpaces: number;
  foreiroProperty: boolean;
  bathroomsExceptForMaids: number;
  maidBathroom: boolean;
  balcony: boolean;
  floorPosition: number;
  idAddress: number;
  address: Address;
  idPatrimonyAcquirerType: number;
  idPatrimonyTransmitterType: number;
  elevator: boolean;
  recreationArea: boolean;
  idItbiRobot: string;
  streetType: number;
  sqlIptu: string;
  notaryNumber: number;
  dependent: boolean;
  
  financingType: string;
  valueFinancing: number;
  totalityTransfer: boolean;
  proportionTransfer: number;
  publicScripture: boolean;
  dateEventScripture: Date;
  scriptureNotesOffice: string;
  scriptureUf: string;
  scriptureCity: string;
}
