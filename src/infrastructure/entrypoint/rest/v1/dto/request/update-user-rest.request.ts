import {IsEmail, IsNotEmpty, IsOptional, IsString, MinLength} from "class-validator";

export class UpdateUserRestRequest {

    @IsString({message: "name must be a string"})
    @IsNotEmpty({message: "name must not be blank"})
    @MinLength(3, {message: "name must have at least 3 characters"})
    public readonly name: string;

    @IsString({message: "email must be a string"})
    @IsNotEmpty({message: "email must not be blank"})
    @IsEmail({}, {message: "email must be a valid email address"})
    public readonly email: string;

    @IsOptional()
    @IsString({message: "password must be a string"})
    public readonly password?: string | null;

    @IsString({message: "role must be a string"})
    @IsNotEmpty({message: "role must not be blank"})
    public readonly role: string;

    @IsString({message: "status must be a string"})
    @IsNotEmpty({message: "status must not be blank"})
    public readonly status: string;
}
