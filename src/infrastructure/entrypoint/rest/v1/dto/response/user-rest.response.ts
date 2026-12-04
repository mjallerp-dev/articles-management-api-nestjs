export class UserRestResponse {

    public constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly email: string,
        public readonly role: string,
        public readonly status: string
    ) {}
}
