import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from "class-validator";

export class RegisterDto {
  @IsEmail({}, { message: "Provide a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email: string;

  @IsString({ message: "Username must be a string" })
  @IsNotEmpty({ message: "Username is required" })
  @MinLength(3, { message: "Username must be at least 3 characters long" })
  @MaxLength(20, { message: "Username must be at most 20 characters long" })
  @Matches(/^[a-zA-Z0-9_]+$/, {
    message: "Username can only contain letters, numbers, and underscores",
  })
  username: string;

  @IsString({ message: "Password must be a string" })
  @IsNotEmpty({ message: "Password is required" })
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @MaxLength(50, { message: "Password must be at most 50 characters long" })
  password: string;

  @IsOptional()
  @IsString({ message: "First Name must be a string" })
  @MaxLength(50, { message: "First Name must be at most 50 characters long" })
  firstName?: string;

  @IsOptional()
  @IsString({ message: "Last Name must be a string" })
  @MaxLength(50, { message: "Last` Name must be at most 50 characters long" })
  lastName?: string;
}
