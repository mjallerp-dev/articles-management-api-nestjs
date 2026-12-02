
export class EmailDestinationModel{

    public readonly destinationEmail: string;
    public readonly destinationName: string;
    public readonly subject: string;
    public readonly body: string;

    public constructor(
        destinationEmail: string,
        destinationName: string,
        subject: string,
        body: string
    ) {
        this.destinationEmail = EmailDestinationModel.validateNotBlank(destinationEmail, "The destination email is required.");
        this.destinationName = EmailDestinationModel.validateNotBlank(destinationName, "The destination name is required.");
        this.subject = EmailDestinationModel.validateNotBlank(subject, "The subject is required.");
        this.body = EmailDestinationModel.validateNotBlank(body, "The message body is required.");
    }

    private static validateNotBlank(value: string, errorMessage: string): string {
        if (value == null || value.trim().length === 0) {
            throw new Error(errorMessage);
        }
        return value.trim();
    }
}