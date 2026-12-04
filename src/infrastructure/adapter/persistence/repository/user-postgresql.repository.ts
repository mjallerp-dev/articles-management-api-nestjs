import {Injectable} from "@nestjs/common";
import {Pool} from "pg";
import {SaveUserPort} from "../../../../application/port/out/save-user.port";
import {UpdateUserPort} from "../../../../application/port/out/update-user.port";
import {GetUserByIdPort} from "../../../../application/port/out/get-user-by-id.port";
import {GetUserByEmailPort} from "../../../../application/port/out/get-user-by-email.port";
import {GetAllUsersPort} from "../../../../application/port/out/get-all-users.port";
import {DeleteUserPort} from "../../../../application/port/out/delete-user.port";
import {UserNotFoundException} from "../../../../domain/exception/user-not-found.exception";
import {UserModel} from "../../../../domain/model/user.model";
import {UserId} from "../../../../domain/value-object/user-id";
import {UserEmail} from "../../../../domain/value-object/user-email";
import {UserEntity} from "../entity/user.entity";
import {UserPersistenceDto} from "../dto/user-persistence.dto";
import {UserPersistenceMapper} from "../mapper/user-persistence.mapper";
import {PersistenceException} from "../exception/persistence.exception";

@Injectable()
export class UserPostgreSqlRepository
    implements SaveUserPort, UpdateUserPort, GetUserByIdPort, GetUserByEmailPort, GetAllUsersPort, DeleteUserPort {

    private static readonly SQL_INSERT =
        "INSERT INTO users (id, name, email, password, role, status, created_at, updated_at) " +
        "VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())";

    private static readonly SQL_UPDATE =
        "UPDATE users SET name = $1, email = $2, password = $3, role = $4, status = $5, updated_at = NOW() " +
        "WHERE id = $6";

    private static readonly SQL_SELECT_BY_ID =
        "SELECT id, name, email, password, role, status, created_at, updated_at " +
        "FROM users WHERE id = $1 LIMIT 1";

    private static readonly SQL_SELECT_BY_EMAIL =
        "SELECT id, name, email, password, role, status, created_at, updated_at " +
        "FROM users WHERE email = $1 LIMIT 1";

    private static readonly SQL_SELECT_ALL =
        "SELECT id, name, email, password, role, status, created_at, updated_at " +
        "FROM users ORDER BY name ASC";

    private static readonly SQL_DELETE = "DELETE FROM users WHERE id = $1";

    private readonly pool: Pool;

    public constructor(pool: Pool) {
        this.pool = pool;
    }

    public async save(user: UserModel): Promise<UserModel> {
        const dto = UserPersistenceMapper.fromModelToDto(user);
        await this.executeSave(dto);
        return this.findByIdOrFail(user.id);
    }

    public async update(user: UserModel): Promise<UserModel> {
        const dto = UserPersistenceMapper.fromModelToDto(user);
        await this.executeUpdate(dto);
        return this.findByIdOrFail(user.id);
    }

    public async getById(userId: UserId): Promise<UserModel | null> {
        try {
            const result = await this.pool.query<UserEntity>(UserPostgreSqlRepository.SQL_SELECT_BY_ID, [userId.value]);
            return result.rows.length === 0 ? null : UserPersistenceMapper.fromEntityToModel(result.rows[0]);
        } catch (error) {
            throw PersistenceException.becauseFindByIdFailed(userId.value, error);
        }
    }

    public async getByEmail(email: UserEmail): Promise<UserModel | null> {
        try {
            const result = await this.pool.query<UserEntity>(UserPostgreSqlRepository.SQL_SELECT_BY_EMAIL, [email.value]);
            return result.rows.length === 0 ? null : UserPersistenceMapper.fromEntityToModel(result.rows[0]);
        } catch (error) {
            throw PersistenceException.becauseFindByEmailFailed(email.value, error);
        }
    }

    public async getAll(): Promise<UserModel[]> {
        try {
            const result = await this.pool.query<UserEntity>(UserPostgreSqlRepository.SQL_SELECT_ALL);
            return UserPersistenceMapper.fromEntitiesToModels(result.rows);
        } catch (error) {
            throw PersistenceException.becauseFindAllFailed(error);
        }
    }

    public async delete(userId: UserId): Promise<void> {
        try {
            await this.pool.query(UserPostgreSqlRepository.SQL_DELETE, [userId.value]);
        } catch (error) {
            throw PersistenceException.becauseDeleteFailed(userId.value, error);
        }
    }

    private async executeSave(dto: UserPersistenceDto): Promise<void> {
        try {
            await this.pool.query(UserPostgreSqlRepository.SQL_INSERT, [dto.id, dto.name, dto.email, dto.password, dto.role, dto.status]);
        } catch (error) {
            throw PersistenceException.becauseSaveFailed(dto.id, error);
        }
    }

    private async executeUpdate(dto: UserPersistenceDto): Promise<void> {
        try {
            await this.pool.query(UserPostgreSqlRepository.SQL_UPDATE, [dto.name, dto.email, dto.password, dto.role, dto.status, dto.id]);
        } catch (error) {
            throw PersistenceException.becauseUpdateFailed(dto.id, error);
        }
    }

    private async findByIdOrFail(userId: UserId): Promise<UserModel> {
        const user = await this.getById(userId);
        if (user === null) {
            throw UserNotFoundException.becauseIdWasNotFound(userId.value);
        }
        return user;
    }
}
