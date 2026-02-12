import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { User } from "./user.entity";
import { UserService } from "./user.service";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  createUser(@Body() useData: Partial<User>): Promise<User> {
    return this.userService.create(useData);
  }

  @Get()
  getAllUsers(): Promise<User[]> {
    return this.userService.findAll();
  }

  @Get(":id")
  getUserById(@Param("id") id: string): Promise<User> {
    return this.userService.findById(id);
  }

  @Patch(":id")
  updateUser(
    @Param("id") id: string,
    @Body() updateData: Partial<User>,
  ): Promise<User> {
    return this.userService.update(id, updateData);
  }

  @Delete(":id")
  deactivateUser(@Param("id") id: string): Promise<User> {
    return this.userService.deactivate(id);
  }
}
