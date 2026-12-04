import {EmailNotificationService} from "../../../src/application/service/email-notification.service";
import {EmailSenderPort} from "../../../src/application/port/out/email-sender.port";
import {EmailDestinationModel} from "../../../src/domain/model/email-destination.model";
import {EmailSenderException} from "../../../src/domain/exception/email-sender.exception";
import {UserModel} from "../../../src/domain/model/user.model";
import {UserId} from "../../../src/domain/value-object/user-id";
import {UserName} from "../../../src/domain/value-object/user-name";
import {UserEmail} from "../../../src/domain/value-object/user-email";
import {UserPassword} from "../../../src/domain/value-object/user-password";
import {UserRole} from "../../../src/domain/enum/user-role.enum";
import {UserFixture} from "../../fixtures/user.fixture";

describe("EmailNotificationService", () => {

    let emailSenderPort: jest.Mocked<EmailSenderPort>;
    let service: EmailNotificationService;
    let warnSpy: jest.SpyInstance;

    beforeEach(() => {
        emailSenderPort = {send: jest.fn().mockResolvedValue(undefined)};
        service = new EmailNotificationService(emailSenderPort);
        warnSpy = jest.spyOn(console, "warn").mockImplementation(() => undefined);
    });

    afterEach(() => warnSpy.mockRestore());

    const sentDestination = (): EmailDestinationModel => emailSenderPort.send.mock.calls[0][0];

    it("should send the welcome email with the temporary password", async () => {
        await service.notifyUserCreated(UserFixture.aUser(UserRole.ADMIN), "Secret123");

        const destination = sentDestination();
        expect(destination.destinationEmail).toBe(UserFixture.EMAIL);
        expect(destination.destinationName).toBe(UserFixture.NAME);
        expect(destination.subject).toBe("Your account has been created - User Management System");
        expect(destination.body).toContain("Hello, Ana Torres");
        expect(destination.body).toContain("<strong>Temporary password:</strong> Secret123");
        expect(destination.body).toContain("<strong>Role:</strong> ADMIN");
        expect(destination.body).not.toMatch(/\{\{\w+\}\}/);
    });

    it("should send the update email with the status and without any password", async () => {
        await service.notifyUserUpdated(UserFixture.anActiveUser());

        const destination = sentDestination();
        expect(destination.subject).toBe("Your account has been updated - User Management System");
        expect(destination.body).toContain("<strong>Status:</strong> ACTIVE");
        expect(destination.body).not.toContain("password");
        expect(destination.body).not.toContain(UserFixture.PASSWORD_HASH);
    });

    it("should escape HTML in the values", async () => {
        const user = UserModel.create(new UserId("user-1"), new UserName("<b>Ana</b> & 'Bob' \"X\""), new UserEmail(UserFixture.EMAIL),
            UserPassword.fromHash(UserFixture.PASSWORD_HASH), UserRole.MEMBER);

        await service.notifyUserCreated(user, "a<b>c");

        const body = sentDestination().body;
        expect(body).toContain("Hello, &lt;b&gt;Ana&lt;/b&gt; &amp; &#39;Bob&#39; &quot;X&quot;");
        expect(body).toContain("a&lt;b&gt;c");
        expect(body).not.toContain("<b>Ana</b>");
    });

    it("should log a warning instead of failing when the sender throws an EmailSenderException", async () => {
        emailSenderPort.send.mockRejectedValue(EmailSenderException.becauseSmtpFailed(UserFixture.EMAIL, "550"));

        await expect(service.notifyUserUpdated(UserFixture.anActiveUser())).resolves.toBeUndefined();
        expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("SMTP error: 550"));
    });

    it("should log a warning instead of failing on any other error", async () => {
        emailSenderPort.send.mockRejectedValue(new Error("network down"));

        await expect(service.notifyUserCreated(UserFixture.aUser(), "Secret123")).resolves.toBeUndefined();
        expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("network down"));
        expect(warnSpy).not.toHaveBeenCalledWith(expect.stringContaining("Secret123"));
    });
});
