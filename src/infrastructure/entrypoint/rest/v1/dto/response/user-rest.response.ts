import {ApiProperty} from "@nestjs/swagger";

export class UserRestResponse {

    @ApiProperty({example: "b3f1c2d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d"})
    public readonly id: string;

    @ApiProperty({example: "Ana Perez"})
    public readonly name: string;

    @ApiProperty({example: "ana.perez@example.com"})
    public readonly email: string;

    @ApiProperty({example: "MEMBER", enum: ["ADMIN", "MEMBER", "REVIEWER"]})
    public readonly role: string;

    @ApiProperty({example: "ACTIVE", enum: ["ACTIVE", "INACTIVE", "PENDING", "BLOCKED"]})
    public readonly status: string;

    public constructor(id: string, name: string, email: string, role: string, status: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.status = status;
    }
}
