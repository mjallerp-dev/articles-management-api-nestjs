export class SmtpConfig {

    public constructor(
        public readonly host: string,
        public readonly port: number,
        public readonly username: string,
        public readonly password: string,
        public readonly fromAddress: string,
        public readonly fromName: string
    ) {}
}
