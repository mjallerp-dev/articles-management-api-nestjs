import {ApiProperty} from "@nestjs/swagger";

export class LoginRestResponse {

    @ApiProperty({description: "JWT to send in the Authorization header.", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."})
    public readonly accessToken: string;

    @ApiProperty({description: "Token type for the Authorization header.", example: "Bearer"})
    public readonly tokenType: string;

    @ApiProperty({description: "Seconds until the token expires.", example: 900})
    public readonly expiresIn: number;

    public constructor(accessToken: string, tokenType: string, expiresIn: number) {
        this.accessToken = accessToken;
        this.tokenType = tokenType;
        this.expiresIn = expiresIn;
    }
}
