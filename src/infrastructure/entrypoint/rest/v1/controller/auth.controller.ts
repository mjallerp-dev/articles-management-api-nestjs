import {Body, Controller, HttpCode, HttpStatus, Post} from "@nestjs/common";
import {LoginUseCase} from "../../../../../application/port/in/login.use-case";
import {LoginRestRequest} from "../dto/request/login-rest.request";
import {LoginRestResponse} from "../dto/response/login-rest.response";
import {UserRestMapper} from "../mapper/user-rest.mapper";
import {JwtTokenService} from "../../../../security/jwt-token.service";
import {Public} from "../../../../security/decorator/public.decorator";

@Controller("api/v1/auth")
export class AuthController {

    private static readonly BEARER_TOKEN_TYPE = "Bearer";

    public constructor(
        private readonly loginUseCase: LoginUseCase,
        private readonly jwtTokenService: JwtTokenService
    ) {}

    @Public()
    @Post("login")
    @HttpCode(HttpStatus.OK)
    public async login(@Body() request: LoginRestRequest): Promise<LoginRestResponse> {
        const user = await this.loginUseCase.execute(UserRestMapper.toLoginCommand(request));
        const accessToken = await this.jwtTokenService.generate(user);
        return new LoginRestResponse(accessToken, AuthController.BEARER_TOKEN_TYPE, this.jwtTokenService.expirationSeconds());
    }
}
