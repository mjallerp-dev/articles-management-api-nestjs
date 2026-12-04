export class BrevoConfig {

    public constructor(
        public readonly apiKey: string,
        public readonly baseUrl: string,
        public readonly fromAddress: string,
        public readonly fromName: string
    ) {}
}
