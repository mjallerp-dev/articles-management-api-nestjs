import {BrevoConfig} from "../config/brevo.config";
import {BrevoContactRequest} from "../dto/request/brevo-contact.request";
import {BrevoSendEmailRequest} from "../dto/request/brevo-send-email.request";
import {EmailDestinationModel} from "../../../../../domain/model/email-destination.model";

export class BrevoEmailMapper {

    private constructor() {}

    public static fromDestinationToRequest(destination: EmailDestinationModel, config: BrevoConfig): BrevoSendEmailRequest {
        return new BrevoSendEmailRequest(
            new BrevoContactRequest(config.fromAddress, config.fromName),
            [new BrevoContactRequest(destination.destinationEmail, destination.destinationName)],
            destination.subject,
            destination.body
        );
    }
}
