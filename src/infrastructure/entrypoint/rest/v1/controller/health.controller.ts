import {readFileSync} from "node:fs";
import {join} from "node:path";
import {Controller, Get} from "@nestjs/common";
import {HealthRestResponse} from "../dto/response/health-rest.response";
import {Public} from "../../../../security/decorator/public.decorator";

interface PackageInfo {
    name: string;
    version: string;
}

@Public()
@Controller("health")
export class HealthController {

    private static readonly STATUS_UP = "UP";
    private static readonly PACKAGE_JSON = "package.json";

    private readonly packageInfo: PackageInfo = HealthController.readPackageInfo();

    @Get()
    public health(): HealthRestResponse {
        return new HealthRestResponse(HealthController.STATUS_UP, this.packageInfo.name, this.packageInfo.version);
    }

    private static readPackageInfo(): PackageInfo {
        const packageJson = readFileSync(join(process.cwd(), HealthController.PACKAGE_JSON), "utf8");
        const {name, version} = JSON.parse(packageJson) as PackageInfo;
        return {name, version};
    }
}
