import { User } from './user.model';
import { SendInviteTextType } from './send-invite-text-type.model';

export class SendInvite{
    id: number;
    created: Date;
    eMailSended: Date;
    sMSSended: Date;
    whatsappSended: Date;
    pushSended: Date;
    idUser: User;
    idSendInviteTextType: SendInviteTextType;
}
