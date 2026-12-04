import {Injectable} from "@nestjs/common";
import {EmailSenderPort} from "../port/out/email-sender.port";
import {EmailSenderException} from "../../domain/exception/email-sender.exception";
import {EmailDestinationModel} from "../../domain/model/email-destination.model";
import {UserModel} from "../../domain/model/user.model";

@Injectable()
export class EmailNotificationService {

    private static readonly SUBJECT_CREATED: string = "Your account has been created - User Management System";
    private static readonly SUBJECT_UPDATED: string = "Your account has been updated - User Management System";

    private static readonly TOKEN_NAME: string = "name";
    private static readonly TOKEN_EMAIL: string = "email";
    private static readonly TOKEN_PASSWORD: string = "password";
    private static readonly TOKEN_ROLE: string = "role";
    private static readonly TOKEN_STATUS: string = "status";

    private static readonly LOG_SEND_FAILED: string =
        "[EmailNotificationService] email failed to send. Cause: {}";

    private static readonly TEMPLATE_USER_CREATED: string = `<html>
<body>
<h2>Hello, {{name}}</h2>
<p>Your account has been created successfully.</p>
<ul>
  <li><strong>Email:</strong> {{email}}</li>
  <li><strong>Temporary password:</strong> {{password}}</li>
  <li><strong>Role:</strong> {{role}}</li>
</ul>
<p>Please change your password after signing in.</p>
</body>
</html>`;

    private static readonly TEMPLATE_USER_UPDATED: string = `<html>
<body>
<h2>Hello, {{name}}</h2>
<p>Your account has been updated successfully.</p>
<ul>
  <li><strong>Email:</strong> {{email}}</li>
  <li><strong>Role:</strong> {{role}}</li>
  <li><strong>Status:</strong> {{status}}</li>
</ul>
</body>
</html>`;

    private readonly emailSenderPort: EmailSenderPort;

    public constructor(emailSenderPort: EmailSenderPort) {
        this.emailSenderPort = emailSenderPort;
    }

    public async notifyUserCreated(user: UserModel, plainPassword: string): Promise<void> {
        const body = EmailNotificationService.renderTemplate(EmailNotificationService.TEMPLATE_USER_CREATED, {
            [EmailNotificationService.TOKEN_NAME]: user.name.value,
            [EmailNotificationService.TOKEN_EMAIL]: user.email.value,
            [EmailNotificationService.TOKEN_PASSWORD]: plainPassword,
            [EmailNotificationService.TOKEN_ROLE]: user.role
        });
        const destination = EmailNotificationService.buildDestination(user, EmailNotificationService.SUBJECT_CREATED, body);
        await this.sendOrLog(destination);
    }

    public async notifyUserUpdated(user: UserModel): Promise<void> {
        const body = EmailNotificationService.renderTemplate(EmailNotificationService.TEMPLATE_USER_UPDATED, {
            [EmailNotificationService.TOKEN_NAME]: user.name.value,
            [EmailNotificationService.TOKEN_EMAIL]: user.email.value,
            [EmailNotificationService.TOKEN_ROLE]: user.role,
            [EmailNotificationService.TOKEN_STATUS]: user.status
        });
        const destination = EmailNotificationService.buildDestination(user, EmailNotificationService.SUBJECT_UPDATED, body);
        await this.sendOrLog(destination);
    }

    private static buildDestination(user: UserModel, subject: string, body: string): EmailDestinationModel {
        return new EmailDestinationModel(user.email.value, user.name.value, subject, body);
    }

    private static renderTemplate(template: string, values: Record<string, string>): string {
        let result = template;
        for (const [token, value] of Object.entries(values)) {
            result = result.replaceAll(`{{${token}}}`, EmailNotificationService.escapeHtml(value));
        }
        return result;
    }

    private static escapeHtml(value: string): string {
        return value
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll("\"", "&quot;")
            .replaceAll("'", "&#39;");
    }

    private async sendOrLog(destination: EmailDestinationModel): Promise<void> {
        try {
            await this.emailSenderPort.send(destination);
        } catch (error) {
            const cause = error instanceof EmailSenderException ? error.message : String(error);
            console.warn(EmailNotificationService.LOG_SEND_FAILED.replace("{}", cause));
        }
    }
}
