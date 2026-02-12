import { ConflictException, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { User } from "src/users/user.entity";
import { UserService } from "src/users/user.service";
import { AuthResponseDto, UserResponseDto } from "./dtos/auth-response.dto";
import { LoginDto } from "./dtos/login.dto";
import { RegisterDto } from "./dtos/register.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    try {
      const user = await this.userService.create(registerDto);
      const payload = { sub: user.id, email: user.email };
      const token = this.jwtService.sign(payload);
      const userResponse = new UserResponseDto(user);
      return new AuthResponseDto(userResponse, token);
    } catch (error) {
      if (error instanceof ConflictException) throw error;
      console.log(error);

      throw new ConflictException("Registration failed. Please try again.");
    }
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.userService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    if (!user) {
      throw new ConflictException("Invalid email or password");
    }
    const payload = { sub: user.id, email: user.email };
    const token = this.jwtService.sign(payload);
    const userResponse = new UserResponseDto(user);
    return new AuthResponseDto(userResponse, token);
  }

  async validateUserById(id: string): Promise<User | null> {
    try {
      return await this.userService.findById(id);
    } catch (error) {
      console.log(error);
      return null;
    }
  }
}
