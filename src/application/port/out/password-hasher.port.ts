export abstract class PasswordHasherPort {

    public abstract hash(plainText: string): Promise<string>;

    public abstract matches(plainText: string, hash: string): Promise<boolean>;
}
