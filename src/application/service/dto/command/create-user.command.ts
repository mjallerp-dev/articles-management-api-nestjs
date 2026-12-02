export class CreateUserCommand {

    public readonly id: string;
    public readonly name: string;
    public readonly email: string;
    public readonly password: string;
    public readonly role: string;

    public constructor(id: string, name: string, email: string, password: string, role: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }
}
