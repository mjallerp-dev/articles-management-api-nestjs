import {ApiProperty} from "@nestjs/swagger";

export class ApiErrorResponse {

    @ApiProperty({description: "HTTP status code.", example: 400})
    public readonly status: number;

    @ApiProperty({description: "Error description.", example: "name must have at least 3 characters"})
    public readonly message: string;

    public constructor(status: number, message: string) {
        this.status = status;
        this.message = message;
    }
}
