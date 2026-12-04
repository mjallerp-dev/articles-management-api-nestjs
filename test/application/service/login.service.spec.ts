import {LoginService} from "../../../src/application/service/login.service";
import {GetUserByEmailPort} from "../../../src/application/port/out/get-user-by-email.port";
import {PasswordHasherPort} from "../../../src/application/port/out/password-hasher.port";
import {LoginCommand} from "../../../src/application/service/dto/command/login.command";
import {InvalidCredentialsException} from "../../../src/domain/exception/invalid-credentials.exception";
import {InvalidUserEmailException} from "../../../src/domain/exception/user-email.exception";
import {UserEmail} from "../../../src/domain/value-object/user-email";
import {UserFixture} from "../../fixtures/user.fixture";
import {asPort, PortMock} from "../../fixtures/port-mock.fixture";

describe("LoginService", () => {

    let getUserByEmailPort: PortMock<GetUserByEmailPort>;
    let passwordHasherPort: PortMock<PasswordHasherPort>;
    let service: LoginService;

    beforeEach(() => {
        getUserByEmailPort = {getByEmail: jest.fn()};
        passwordHasherPort = {hash: jest.fn(), matches: jest.fn()};
        service = new LoginService(asPort(getUserByEmailPort), asPort(passwordHasherPort));
    });

    it("should return the active user when the credentials are valid", async () => {
        const user = UserFixture.anActiveUser();
        getUserByEmailPort.getByEmail.mockResolvedValue(user);
        passwordHasherPort.matches.mockResolvedValue(true);

        const result = await service.execute(new LoginCommand(" ANA@example.com ", " Secret123 "));

        expect(result).toBe(user);
        expect(getUserByEmailPort.getByEmail).toHaveBeenCalledWith(new UserEmail(UserFixture.EMAIL));
        expect(passwordHasherPort.matches).toHaveBeenCalledWith("Secret123", UserFixture.PASSWORD_HASH);
    });

    it("should fail with the generic message when the email does not exist", async () => {
        getUserByEmailPort.getByEmail.mockResolvedValue(null);

        await expect(service.execute(new LoginCommand(UserFixture.EMAIL, "Secret123"))).rejects.toThrow("Invalid email or password.");
        expect(passwordHasherPort.matches).not.toHaveBeenCalled();
    });

    it("should fail with the same generic message when the password is wrong", async () => {
        getUserByEmailPort.getByEmail.mockResolvedValue(UserFixture.anActiveUser());
        passwordHasherPort.matches.mockResolvedValue(false);

        await expect(service.execute(new LoginCommand(UserFixture.EMAIL, "Wrong123"))).rejects.toThrow("Invalid email or password.");
    });

    it("should treat a missing password as an empty one", async () => {
        getUserByEmailPort.getByEmail.mockResolvedValue(UserFixture.anActiveUser());
        passwordHasherPort.matches.mockResolvedValue(false);

        await expect(service.execute(new LoginCommand(UserFixture.EMAIL, null as unknown as string))).rejects.toBeInstanceOf(InvalidCredentialsException);
        expect(passwordHasherPort.matches).toHaveBeenCalledWith("", UserFixture.PASSWORD_HASH);
    });

    it("should fail when the user is not active, only after checking the password", async () => {
        getUserByEmailPort.getByEmail.mockResolvedValue(UserFixture.aUser());
        passwordHasherPort.matches.mockResolvedValue(true);

        await expect(service.execute(new LoginCommand(UserFixture.EMAIL, "Secret123"))).rejects.toThrow("Your account is not active.");
    });

    it("should reject an email with an invalid format", async () => {
        await expect(service.execute(new LoginCommand("not-an-email", "Secret123"))).rejects.toBeInstanceOf(InvalidUserEmailException);
        expect(getUserByEmailPort.getByEmail).not.toHaveBeenCalled();
    });
});
