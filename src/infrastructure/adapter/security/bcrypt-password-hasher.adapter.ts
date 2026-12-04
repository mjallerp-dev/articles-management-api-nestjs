import {Injectable} from "@nestjs/common";
import {compare, hash} from "bcryptjs";
import {PasswordHasherPort} from "../../../application/port/out/password-hasher.port";

@Injectable()
export class BcryptPasswordHasherAdapter implements PasswordHasherPort {

    private static readonly BCRYPT_COST = 12;

    public async hash(plainText: string): Promise<string> {
        return hash(plainText, BcryptPasswordHasherAdapter.BCRYPT_COST);
    }

    public async matches(plainText: string, hashedValue: string): Promise<boolean> {
        return compare(plainText, hashedValue);
    }
}
