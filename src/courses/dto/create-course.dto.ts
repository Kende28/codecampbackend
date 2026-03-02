import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from "class-validator"
import { records_kind, records_type } from "generated/prisma/enums"

export class CreateCourseDto {
  @IsNotEmpty()
  @IsString()
  @Min(3)
  @Max(100)
  name: string 

  @IsNotEmpty()
  @IsEnum(records_kind)
  kind: records_kind

  @IsNotEmpty()
  @IsEnum(records_type)
  type: records_type
  
  @IsOptional()
  @IsNumber()
  @Min(30)
  @Max(240)
  length: number
  
  @IsOptional()
  @IsString()
  @Min(3)
  @Max(100)
  instructor: string
}
