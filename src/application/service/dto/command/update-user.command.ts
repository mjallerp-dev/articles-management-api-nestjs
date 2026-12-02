export class UpdateUserCommand {

    public readonly id: string;
    public readonly name: string;
    public readonly email: string;
    public readonly password: string | null;
    public readonly role: string;
    public readonly status: string;

    public constructor(id: string, name: string, email: string, password: string | null, role: string, status: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.status = status;
    }
}
