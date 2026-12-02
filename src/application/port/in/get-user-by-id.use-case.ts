import {UserModel} from "../../../domain/model/user.model";
import {GetUserByIdQuery} from "../../service/dto/query/get-user-by-id.query";

export abstract class GetUserByIdUseCase {

    public abstract execute(query: GetUserByIdQuery): Promise<UserModel>;
}
