import { IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateUserDto {
  @IsOptional()
  @IsString({ message: "First Name must be a string" })
  @MaxLength(50, { message: "First Name must be at most 50 characters long" })
  firstName?: string;

  @IsOptional()
  @IsString({ message: "Last Name must be a string" })
  @MaxLength(50, { message: "Last` Name must be at most 50 characters long" })
  lastName?: string;
}
