import { Patrimony } from './patrimony.model';

export class PatrimonyIPTU{
    id: number;
    idDocument: string;
    registryNumber: number;
    craft: number;
    book: number;
    paper: number;
    date: Date;
    guideNumber: number;
    created: Date;
    patrimonyMunicipalRegistration: string;
    patrimonyPatrimonyMunicipalRegistration: Patrimony;
}
