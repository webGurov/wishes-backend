import { Priority } from "@prisma/client";
import { IsEnum, IsOptional, IsString, IsUrl } from "class-validator";

export class CreateWishDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUrl()
  link?: string;

  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority
}
