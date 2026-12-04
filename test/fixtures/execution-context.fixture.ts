import {ExecutionContext} from "@nestjs/common";

export class ExecutionContextFixture {

    private constructor() {}

    public static withRequest(request: object): ExecutionContext {
        return {
            getHandler: () => function handler(): void {},
            getClass: () => class Controller {},
            switchToHttp: () => ({getRequest: () => request})
        } as unknown as ExecutionContext;
    }
}
