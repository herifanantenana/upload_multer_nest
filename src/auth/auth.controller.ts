import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { User } from "src/users/user.entity";
import { AuthService } from "./auth.service";
import { CurrentUser } from "./decorator/current-user.decorator";
import { AuthResponseDto, UserResponseDto } from "./dtos/auth-response.dto";
import { LoginDto } from "./dtos/login.dto";
import { RegisterDto } from "./dtos/register.dto";
import { JwtGuard } from "./guard/jwt.guard";

@Controller("auth")
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  async register(@Body() registerDto: RegisterDto): Promise<AuthResponseDto> {
    return this.authService.register(registerDto);
  }

  @Post("login")
  async login(@Body() loginDto: LoginDto): Promise<AuthResponseDto> {
    return this.authService.login(loginDto);
  }

  @Get("profile")
  @UseGuards(JwtGuard)
  async getProfile(@CurrentUser() user: User): Promise<UserResponseDto> {
    return Promise.resolve(new UserResponseDto(user));
  }
}
