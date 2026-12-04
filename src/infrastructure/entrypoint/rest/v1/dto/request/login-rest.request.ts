import {IsEmail, IsNotEmpty, IsString} from "class-validator";

export class LoginRestRequest {

    @IsString({message: "email must be a string"})
    @IsNotEmpty({message: "email must not be blank"})
    @IsEmail({}, {message: "email must be a valid email address"})
    public readonly email: string;

    @IsString({message: "password must be a string"})
    @IsNotEmpty({message: "password must not be blank"})
    public readonly password: string;
}
