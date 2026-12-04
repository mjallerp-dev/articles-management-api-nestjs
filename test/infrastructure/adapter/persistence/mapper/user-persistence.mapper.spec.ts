import {UserPersistenceMapper} from "../../../../../src/infrastructure/adapter/persistence/mapper/user-persistence.mapper";
import {UserRole} from "../../../../../src/domain/enum/user-role.enum";
import {UserStatus} from "../../../../../src/domain/enum/user-status.enum";
import {UserFixture} from "../../../../fixtures/user.fixture";
import {EntityFixture} from "../../../../fixtures/entity.fixture";

describe("UserPersistenceMapper", () => {

    it("should map the model to the persistence dto, including the hash", () => {
        expect(UserPersistenceMapper.fromModelToDto(UserFixture.aUser(UserRole.ADMIN))).toEqual({
            id: UserFixture.ID,
            name: UserFixture.NAME,
            email: UserFixture.EMAIL,
            password: UserFixture.PASSWORD_HASH,
            role: "ADMIN",
            status: "PENDING"
        });
    });

    it("should map the entity to the model", () => {
        const user = UserPersistenceMapper.fromEntityToModel(EntityFixture.aUserEntity({role: "reviewer", status: "blocked"}));

        expect(user.id.value).toBe(UserFixture.ID);
        expect(user.password.value).toBe(UserFixture.PASSWORD_HASH);
        expect(user.role).toBe(UserRole.REVIEWER);
        expect(user.status).toBe(UserStatus.BLOCKED);
    });

    it("should map a list of entities", () => {
        expect(UserPersistenceMapper.fromEntitiesToModels([EntityFixture.aUserEntity()])).toHaveLength(1);
        expect(UserPersistenceMapper.fromEntitiesToModels([])).toEqual([]);
    });
});
