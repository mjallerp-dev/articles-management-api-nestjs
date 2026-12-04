import {Injectable} from "@nestjs/common";
import {GetAllUsersUseCase} from "../port/in/get-all-users.use-case";
import {GetAllUsersPort} from "../port/out/get-all-users.port";
import {UserModel} from "../../domain/model/user.model";

@Injectable()
export class GetAllUsersService implements GetAllUsersUseCase {

    private readonly getAllUsersPort: GetAllUsersPort;

    public constructor(getAllUsersPort: GetAllUsersPort) {
        this.getAllUsersPort = getAllUsersPort;
    }

    public async execute(): Promise<UserModel[]> {
        return this.getAllUsersPort.getAll();
    }
}
