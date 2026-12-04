import {CreateUserService} from "../../../src/application/service/create-user.service";
import {UpdateUserService} from "../../../src/application/service/update-user.service";
import {DeleteUserService} from "../../../src/application/service/delete-user.service";
import {GetUserByIdService} from "../../../src/application/service/get-user-by-id.service";
import {GetAllUsersService} from "../../../src/application/service/get-all-users.service";
import {EmailNotificationService} from "../../../src/application/service/email-notification.service";
import {SaveUserPort} from "../../../src/application/port/out/save-user.port";
import {UpdateUserPort} from "../../../src/application/port/out/update-user.port";
import {DeleteUserPort} from "../../../src/application/port/out/delete-user.port";
import {GetUserByIdPort} from "../../../src/application/port/out/get-user-by-id.port";
import {GetUserByEmailPort} from "../../../src/application/port/out/get-user-by-email.port";
import {GetAllUsersPort} from "../../../src/application/port/out/get-all-users.port";
import {PasswordHasherPort} from "../../../src/application/port/out/password-hasher.port";
import {CreateUserCommand} from "../../../src/application/service/dto/command/create-user.command";
import {UpdateUserCommand} from "../../../src/application/service/dto/command/update-user.command";
import {DeleteUserCommand} from "../../../src/application/service/dto/command/delete-user.command";
import {GetUserByIdQuery} from "../../../src/application/service/dto/query/get-user-by-id.query";
import {UserAlreadyExistsException} from "../../../src/domain/exception/user-already-exists.exception";
import {UserNotFoundException} from "../../../src/domain/exception/user-not-found.exception";
import {InvalidUserPasswordException} from "../../../src/domain/exception/user-password.exception";
import {UserModel} from "../../../src/domain/model/user.model";
import {UserId} from "../../../src/domain/value-object/user-id";
import {UserName} from "../../../src/domain/value-object/user-name";
import {UserEmail} from "../../../src/domain/value-object/user-email";
import {UserStatus} from "../../../src/domain/enum/user-status.enum";
import {UserRole} from "../../../src/domain/enum/user-role.enum";
import {UserFixture} from "../../fixtures/user.fixture";
import {asPort, PortMock} from "../../fixtures/port-mock.fixture";

describe("User services", () => {

    const NEW_HASH = "$2a$12$newHashUsedOnlyInTests";
    const existingUser = UserFixture.anActiveUser();

    let saveUserPort: PortMock<SaveUserPort>;
    let updateUserPort: PortMock<UpdateUserPort>;
    let deleteUserPort: PortMock<DeleteUserPort>;
    let getUserByIdPort: PortMock<GetUserByIdPort>;
    let getUserByEmailPort: PortMock<GetUserByEmailPort>;
    let getAllUsersPort: PortMock<GetAllUsersPort>;
    let passwordHasherPort: PortMock<PasswordHasherPort>;
    let emailNotificationService: jest.Mocked<Pick<EmailNotificationService, "notifyUserCreated" | "notifyUserUpdated">>;

    beforeEach(() => {
        saveUserPort = {save: jest.fn(async (user: UserModel) => user)};
        updateUserPort = {update: jest.fn(async (user: UserModel) => user)};
        deleteUserPort = {delete: jest.fn().mockResolvedValue(undefined)};
        getUserByIdPort = {getById: jest.fn()};
        getUserByEmailPort = {getByEmail: jest.fn()};
        getAllUsersPort = {getAll: jest.fn()};
        passwordHasherPort = {hash: jest.fn().mockResolvedValue(NEW_HASH), matches: jest.fn()};
        emailNotificationService = {notifyUserCreated: jest.fn().mockResolvedValue(undefined), notifyUserUpdated: jest.fn().mockResolvedValue(undefined)};
    });

    const notifications = (): EmailNotificationService => emailNotificationService as unknown as EmailNotificationService;

    describe("CreateUserService", () => {

        const createService = (): CreateUserService =>
            new CreateUserService(asPort(saveUserPort), asPort(getUserByEmailPort), asPort(passwordHasherPort), notifications());

        it("should hash the password, save a PENDING user and notify with the plain password", async () => {
            getUserByEmailPort.getByEmail.mockResolvedValue(null);

            const result = await createService().execute(new CreateUserCommand("user-1", "Ana Torres", "ANA@example.com", " Secret123 ", "admin"));

            expect(passwordHasherPort.hash).toHaveBeenCalledWith("Secret123");
            expect(result.password.value).toBe(NEW_HASH);
            expect(result.email.value).toBe("ana@example.com");
            expect(result.role).toBe(UserRole.ADMIN);
            expect(result.status).toBe(UserStatus.PENDING);
            expect(emailNotificationService.notifyUserCreated).toHaveBeenCalledWith(result, "Secret123");
        });

        it("should fail with 'already exists' when the email is taken", async () => {
            getUserByEmailPort.getByEmail.mockResolvedValue(existingUser);

            await expect(createService().execute(new CreateUserCommand("user-2", "Bob Smith", UserFixture.EMAIL, "Secret123", "MEMBER")))
                .rejects.toBeInstanceOf(UserAlreadyExistsException);
            expect(passwordHasherPort.hash).not.toHaveBeenCalled();
            expect(saveUserPort.save).not.toHaveBeenCalled();
            expect(emailNotificationService.notifyUserCreated).not.toHaveBeenCalled();
        });

        it("should reject a short password before hashing it", async () => {
            getUserByEmailPort.getByEmail.mockResolvedValue(null);

            await expect(createService().execute(new CreateUserCommand("user-2", "Bob Smith", "bob@example.com", "short", "MEMBER")))
                .rejects.toBeInstanceOf(InvalidUserPasswordException);
            expect(passwordHasherPort.hash).not.toHaveBeenCalled();
        });

        it("should not wait for the email notification", async () => {
            getUserByEmailPort.getByEmail.mockResolvedValue(null);
            emailNotificationService.notifyUserCreated.mockReturnValue(new Promise(() => undefined));

            await expect(createService().execute(new CreateUserCommand("user-1", "Ana Torres", "ana@example.com", "Secret123", "MEMBER")))
                .resolves.toBeDefined();
        });
    });

    describe("UpdateUserService", () => {

        const updateService = (): UpdateUserService =>
            new UpdateUserService(asPort(updateUserPort), asPort(getUserByIdPort), asPort(getUserByEmailPort), asPort(passwordHasherPort), notifications());

        it("should keep the current password when no new password is sent", async () => {
            getUserByIdPort.getById.mockResolvedValue(existingUser);
            getUserByEmailPort.getByEmail.mockResolvedValue(null);

            const result = await updateService().execute(new UpdateUserCommand("user-1", "Ana Maria", "new@example.com", "  ", "REVIEWER", "BLOCKED"));

            expect(passwordHasherPort.hash).not.toHaveBeenCalled();
            expect(result.password).toBe(existingUser.password);
            expect(result.name.value).toBe("Ana Maria");
            expect(result.status).toBe(UserStatus.BLOCKED);
            expect(emailNotificationService.notifyUserUpdated).toHaveBeenCalledWith(result);
        });

        it("should hash the new password when it is sent", async () => {
            getUserByIdPort.getById.mockResolvedValue(existingUser);
            getUserByEmailPort.getByEmail.mockResolvedValue(null);

            const result = await updateService().execute(new UpdateUserCommand("user-1", "Ana Torres", UserFixture.EMAIL, "NewSecret1", "MEMBER", "ACTIVE"));

            expect(passwordHasherPort.hash).toHaveBeenCalledWith("NewSecret1");
            expect(result.password.value).toBe(NEW_HASH);
        });

        it("should allow the user to keep their own email", async () => {
            getUserByIdPort.getById.mockResolvedValue(existingUser);
            getUserByEmailPort.getByEmail.mockResolvedValue(existingUser);

            await expect(updateService().execute(new UpdateUserCommand("user-1", "Ana Torres", UserFixture.EMAIL, null, "MEMBER", "ACTIVE")))
                .resolves.toBeDefined();
        });

        it("should fail with 'already exists' when another user has the email", async () => {
            const anotherUser = new UserModel(new UserId("user-2"), new UserName("Bob Smith"), new UserEmail("bob@example.com"),
                existingUser.password, UserRole.MEMBER, UserStatus.ACTIVE);
            getUserByIdPort.getById.mockResolvedValue(existingUser);
            getUserByEmailPort.getByEmail.mockResolvedValue(anotherUser);

            await expect(updateService().execute(new UpdateUserCommand("user-1", "Ana Torres", "bob@example.com", null, "MEMBER", "ACTIVE")))
                .rejects.toBeInstanceOf(UserAlreadyExistsException);
            expect(updateUserPort.update).not.toHaveBeenCalled();
        });

        it("should fail with 'not found' when the user does not exist", async () => {
            getUserByIdPort.getById.mockResolvedValue(null);

            await expect(updateService().execute(new UpdateUserCommand("user-9", "Ana Torres", UserFixture.EMAIL, null, "MEMBER", "ACTIVE")))
                .rejects.toBeInstanceOf(UserNotFoundException);
            expect(getUserByEmailPort.getByEmail).not.toHaveBeenCalled();
            expect(updateUserPort.update).not.toHaveBeenCalled();
        });
    });

    describe("DeleteUserService", () => {

        it("should delete the user when it exists", async () => {
            getUserByIdPort.getById.mockResolvedValue(existingUser);

            await new DeleteUserService(asPort(deleteUserPort), asPort(getUserByIdPort)).execute(new DeleteUserCommand("user-1"));

            expect(deleteUserPort.delete).toHaveBeenCalledWith(new UserId("user-1"));
        });

        it("should fail with 'not found' and not delete when the user does not exist", async () => {
            getUserByIdPort.getById.mockResolvedValue(null);

            await expect(new DeleteUserService(asPort(deleteUserPort), asPort(getUserByIdPort)).execute(new DeleteUserCommand("user-9")))
                .rejects.toThrow("The user with id 'user-9' was not found.");
            expect(deleteUserPort.delete).not.toHaveBeenCalled();
        });
    });

    describe("GetUserByIdService", () => {

        it("should return the user when it exists", async () => {
            getUserByIdPort.getById.mockResolvedValue(existingUser);

            await expect(new GetUserByIdService(asPort(getUserByIdPort)).execute(new GetUserByIdQuery("user-1"))).resolves.toBe(existingUser);
        });

        it("should fail with 'not found' when the user does not exist", async () => {
            getUserByIdPort.getById.mockResolvedValue(null);

            await expect(new GetUserByIdService(asPort(getUserByIdPort)).execute(new GetUserByIdQuery("user-9"))).rejects.toBeInstanceOf(UserNotFoundException);
        });
    });

    describe("GetAllUsersService", () => {

        it("should return every user from the port", async () => {
            getAllUsersPort.getAll.mockResolvedValue([existingUser]);

            await expect(new GetAllUsersService(asPort(getAllUsersPort)).execute()).resolves.toEqual([existingUser]);
        });
    });
});
