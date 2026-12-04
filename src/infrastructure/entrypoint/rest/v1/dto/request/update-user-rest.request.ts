import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";
import {IsEmail, IsNotEmpty, IsOptional, IsString, MinLength} from "class-validator";

export class UpdateUserRestRequest {

    @ApiProperty({description: "Full name.", example: "Ana Perez", minLength: 3})
    @IsString({message: "name must be a string"})
    @IsNotEmpty({message: "name must not be blank"})
    @MinLength(3, {message: "name must have at least 3 characters"})
    public readonly name: string;

    @ApiProperty({description: "Email address. It must not belong to another user.", example: "ana.perez@example.com", format: "email"})
    @IsString({message: "email must be a string"})
    @IsNotEmpty({message: "email must not be blank"})
    @IsEmail({}, {message: "email must be a valid email address"})
    public readonly email: string;

    @ApiPropertyOptional({description: "New password. Omit it or send null to keep the current one.", example: "NewSecret123", minLength: 8, nullable: true})
    @IsOptional()
    @IsString({message: "password must be a string"})
    public readonly password?: string | null;

    @ApiProperty({description: "User role.", example: "MEMBER", enum: ["ADMIN", "MEMBER", "REVIEWER"]})
    @IsString({message: "role must be a string"})
    @IsNotEmpty({message: "role must not be blank"})
    public readonly role: string;

    @ApiProperty({description: "Account status. New users are PENDING until an ADMIN activates them.", example: "ACTIVE", enum: ["ACTIVE", "INACTIVE", "PENDING", "BLOCKED"]})
    @IsString({message: "status must be a string"})
    @IsNotEmpty({message: "status must not be blank"})
    public readonly status: string;
}
