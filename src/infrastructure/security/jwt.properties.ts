export class JwtProperties {

    public constructor(
        public readonly secret: Buffer,
        public readonly expirationSeconds: number
    ) {}
}
