import {UserPersistenceDto} from "../dto/user-persistence.dto";
import {UserEntity} from "../entity/user.entity";
import {UserModel} from "../../../../domain/model/user.model";
import {UserId} from "../../../../domain/value-object/user-id";
import {UserName} from "../../../../domain/value-object/user-name";
import {UserEmail} from "../../../../domain/value-object/user-email";
import {UserPassword} from "../../../../domain/value-object/user-password";
import {UserRole} from "../../../../domain/enum/user-role.enum";
import {UserStatus} from "../../../../domain/enum/user-status.enum";

export class UserPersistenceMapper {

    private constructor() {}

    public static fromModelToDto(user: UserModel): UserPersistenceDto {
        return new UserPersistenceDto(
            user.id.value,
            user.name.value,
            user.email.value,
            user.password.value,
            user.role,
            user.status
        );
    }

    public static fromEntityToModel(entity: UserEntity): UserModel {
        return new UserModel(
            new UserId(entity.id),
            new UserName(entity.name),
            new UserEmail(entity.email),
            UserPassword.fromHash(entity.password),
            UserRole.fromString(entity.role),
            UserStatus.fromString(entity.status)
        );
    }

    public static fromEntitiesToModels(entities: UserEntity[]): UserModel[] {
        return entities.map((entity) => UserPersistenceMapper.fromEntityToModel(entity));
    }
}
