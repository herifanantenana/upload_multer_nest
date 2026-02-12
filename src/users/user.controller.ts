import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { UserResponseDto } from "src/auth/dtos/auth-response.dto";
import { RegisterDto } from "src/auth/dtos/register.dto";
import { UpdateUserDto } from "src/auth/dtos/update-user.dto";
import { User } from "./user.entity";
import { UserService } from "./user.service";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async createUser(@Body() useData: RegisterDto): Promise<UserResponseDto> {
    const user = await this.userService.create(useData);
    return new UserResponseDto(user);
  }

  @Get()
  async findAllUser(): Promise<UserResponseDto[]> {
    const users = await this.userService.findAll();
    return users.map((user) => new UserResponseDto(user));
  }

  @Get(":id")
  async findOneUser(@Param("id") id: string): Promise<UserResponseDto> {
    const user = await this.userService.findById(id);
    return new UserResponseDto(user);
  }

  @Patch(":id")
  async updateUser(
    @Param("id") id: string,
    @Body() updateData: Partial<User>,
  ): Promise<UpdateUserDto> {
    const updatedUser = await this.userService.update(id, updateData);
    return new UserResponseDto(updatedUser);
  }

  @Delete(":id")
  async deactivateUser(@Param("id") id: string): Promise<UserResponseDto> {
    const deactivatedUser = await this.userService.deactivate(id);
    return new UserResponseDto(deactivatedUser);
  }
}
