import { City } from './city.model';

export class Address{
    id: number;
    street: String;
    number: number;
    complement: String;
    district: String;
    zipCode: number;
    citySig: string;
    city: City;
}
