import {applyDecorators} from "@nestjs/common";
import {ApiOperation, ApiResponse} from "@nestjs/swagger";
import {HealthRestResponse} from "../../dto/response/health-rest.response";

export class HealthControllerDocs {

    public static readonly TAG = "Health";

    private constructor() {}

    public static health(): MethodDecorator {
        return applyDecorators(
            ApiOperation({summary: "Service status (public)", description: "Returns UP with the project name and version."}),
            ApiResponse({status: 200, description: "The service is running.", type: HealthRestResponse})
        );
    }
}
