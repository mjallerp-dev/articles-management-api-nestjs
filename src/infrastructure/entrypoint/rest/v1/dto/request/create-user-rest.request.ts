import {IsEmail, IsNotEmpty, IsString, MinLength} from "class-validator";

export class CreateUserRestRequest {

    @IsString({message: "id must be a string"})
    @IsNotEmpty({message: "id must not be blank"})
    public readonly id: string;

    @IsString({message: "name must be a string"})
    @IsNotEmpty({message: "name must not be blank"})
    @MinLength(3, {message: "name must have at least 3 characters"})
    public readonly name: string;

    @IsString({message: "email must be a string"})
    @IsNotEmpty({message: "email must not be blank"})
    @IsEmail({}, {message: "email must be a valid email address"})
    public readonly email: string;

    @IsString({message: "password must be a string"})
    @IsNotEmpty({message: "password must not be blank"})
    @MinLength(8, {message: "password must have at least 8 characters"})
    public readonly password: string;

    @IsString({message: "role must be a string"})
    @IsNotEmpty({message: "role must not be blank"})
    public readonly role: string;
}
