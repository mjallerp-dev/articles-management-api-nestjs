import {ApiProperty} from "@nestjs/swagger";
import {IsEmail, IsNotEmpty, IsString, MinLength} from "class-validator";

export class CreateUserRestRequest {

    @ApiProperty({description: "Unique user identifier.", example: "b3f1c2d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d"})
    @IsString({message: "id must be a string"})
    @IsNotEmpty({message: "id must not be blank"})
    public readonly id: string;

    @ApiProperty({description: "Full name.", example: "Ana Perez", minLength: 3})
    @IsString({message: "name must be a string"})
    @IsNotEmpty({message: "name must not be blank"})
    @MinLength(3, {message: "name must have at least 3 characters"})
    public readonly name: string;

    @ApiProperty({description: "Email address. It must be unique.", example: "ana.perez@example.com", format: "email"})
    @IsString({message: "email must be a string"})
    @IsNotEmpty({message: "email must not be blank"})
    @IsEmail({}, {message: "email must be a valid email address"})
    public readonly email: string;

    @ApiProperty({description: "Password in plain text. It is stored as a BCrypt hash.", example: "Secret123", minLength: 8})
    @IsString({message: "password must be a string"})
    @IsNotEmpty({message: "password must not be blank"})
    @MinLength(8, {message: "password must have at least 8 characters"})
    public readonly password: string;

    @ApiProperty({description: "User role.", example: "MEMBER", enum: ["ADMIN", "MEMBER", "REVIEWER"]})
    @IsString({message: "role must be a string"})
    @IsNotEmpty({message: "role must not be blank"})
    public readonly role: string;
}
