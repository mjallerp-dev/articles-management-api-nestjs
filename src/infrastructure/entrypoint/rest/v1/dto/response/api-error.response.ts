export class ApiErrorResponse {

    public constructor(
        public readonly status: number,
        public readonly message: string
    ) {}
}
