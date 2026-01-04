export class TransactionCertification{
    id: number;
    idtransaction: number;
    certificateName: string;
    certificatePath: string;
    certificateFilename: string;
    received: Date;
    buyerSeen: Date;
    buyerAccept:boolean;
    buyerRefuse:boolean;
    buyerResponse: Date;
    buyerWeSolve:boolean;
    buyerWhyRejected: string;
    sellerSeen: Date;
    sellerAccept:boolean;
    sellerRefuse:boolean;
    sellerResponse: Date;
    sellerWeSolve:boolean;
    sellerWhyRejected: string;
    expirationDate: Date;
    receiptForecast: Date;
    value: number;
    ecartorioId: string;
    notary: string;
    errors: Array<string>;
}