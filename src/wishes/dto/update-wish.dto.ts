import { PartialType } from "@nestjs/mapped-types";
import { CreateWishDto } from "./create-wishes.dto";
import { IsBoolean, IsOptional } from "class-validator";

export class UpdateWishDto extends PartialType(CreateWishDto) {
  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;
}