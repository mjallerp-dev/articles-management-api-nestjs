import {Injectable} from "@nestjs/common";
import {GetUserByIdUseCase} from "../port/in/get-user-by-id.use-case";
import {GetUserByIdQuery} from "./dto/query/get-user-by-id.query";
import {GetUserByIdPort} from "../port/out/get-user-by-id.port";
import {UserApplicationMapper} from "./mapper/user-application.mapper";
import {UserNotFoundException} from "../../domain/exception/user-not-found.exception";
import {UserModel} from "../../domain/model/user.model";

@Injectable()
export class GetUserByIdService implements GetUserByIdUseCase {

    private readonly getUserByIdPort: GetUserByIdPort;

    public constructor(getUserByIdPort: GetUserByIdPort) {
        this.getUserByIdPort = getUserByIdPort;
    }

    public async execute(query: GetUserByIdQuery): Promise<UserModel> {
        const userId = UserApplicationMapper.fromGetUserByIdQueryToUserId(query);
        const user = await this.getUserByIdPort.getById(userId);
        if (user === null) {
            throw UserNotFoundException.becauseIdWasNotFound(userId.value);
        }
        return user;
    }
}
