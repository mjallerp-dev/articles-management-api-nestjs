export class HealthRestResponse {

    public constructor(
        public readonly status: string,
        public readonly name: string,
        public readonly version: string
    ) {}
}
