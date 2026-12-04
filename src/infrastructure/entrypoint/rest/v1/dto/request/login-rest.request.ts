import {ApiProperty} from "@nestjs/swagger";
import {IsEmail, IsNotEmpty, IsString} from "class-validator";

export class LoginRestRequest {

    @ApiProperty({description: "Registered email address.", example: "ana.perez@example.com", format: "email"})
    @IsString({message: "email must be a string"})
    @IsNotEmpty({message: "email must not be blank"})
    @IsEmail({}, {message: "email must be a valid email address"})
    public readonly email: string;

    @ApiProperty({description: "Password in plain text.", example: "Secret123"})
    @IsString({message: "password must be a string"})
    @IsNotEmpty({message: "password must not be blank"})
    public readonly password: string;
}
