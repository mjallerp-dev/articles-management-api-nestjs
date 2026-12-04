import {ApiProperty} from "@nestjs/swagger";

export class HealthRestResponse {

    @ApiProperty({example: "UP"})
    public readonly status: string;

    @ApiProperty({example: "articles-management-api-nestjs"})
    public readonly name: string;

    @ApiProperty({example: "0.0.1"})
    public readonly version: string;

    public constructor(status: string, name: string, version: string) {
        this.status = status;
        this.name = name;
        this.version = version;
    }
}
