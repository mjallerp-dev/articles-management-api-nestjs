import {BrevoContactRequest} from "./brevo-contact.request";

export class BrevoSendEmailRequest {

    public constructor(
        public readonly sender: BrevoContactRequest,
        public readonly to: BrevoContactRequest[],
        public readonly subject: string,
        public readonly htmlContent: string
    ) {}
}
