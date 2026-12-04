export class LoginRestResponse {

    public constructor(
        public readonly accessToken: string,
        public readonly tokenType: string,
        public readonly expiresIn: number
    ) {}
}
