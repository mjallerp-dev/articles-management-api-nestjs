import {SendMailOptions} from "nodemailer";
import {SmtpConfig} from "../config/smtp.config";
import {EmailDestinationModel} from "../../../../../domain/model/email-destination.model";

export class SmtpEmailMapper {

    private constructor() {}

    public static fromDestinationToMailOptions(destination: EmailDestinationModel, config: SmtpConfig): SendMailOptions {
        return {
            from: {address: config.fromAddress, name: config.fromName},
            to: {address: destination.destinationEmail, name: destination.destinationName},
            subject: destination.subject,
            html: destination.body
        };
    }
}
