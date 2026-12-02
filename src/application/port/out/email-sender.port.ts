import {EmailDestinationModel} from "../../../domain/model/email-destination.model";

export abstract class EmailSenderPort {

    public abstract send(destination: EmailDestinationModel): Promise<void>;
}
