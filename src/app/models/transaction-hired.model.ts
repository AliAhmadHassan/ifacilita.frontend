import { PlatformWorkflow } from './platform-workflow.model';
import { Transaction } from './transaction.model';

export class TransactionHired{
    id: number;
    idTransaction: number;
    transaction: Transaction;
    idPlatformWorkflow: number;
    platformWorkflow: PlatformWorkflow;
    completed: boolean; 
}