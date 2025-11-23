import { IsString, IsNotEmpty, IsIn, IsObject, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class GenerateDocumentDto {
  @IsString()
  @IsNotEmpty()
  templateId: string;

  @IsString()
  @IsNotEmpty()
  version: string;

  @IsString()
  @IsIn(['html', 'pdf'])
  format: 'html' | 'pdf';

  @IsObject()
  @IsNotEmpty()
  data: Record<string, any>;
}
