import { Controller, Post, Body, Res, BadRequestException } from '@nestjs/common';
import type { Response } from 'express';
import { DocumentsService } from './documents.service';
import { GenerateDocumentDto } from './dto/generate-document.dto';

@Controller('documents')
export class DocumentsController {
    constructor(private readonly documentsService: DocumentsService) { }

    @Post('generate')
    async generate(@Body() dto: GenerateDocumentDto, @Res() res: Response) {
        try {
            const { stream, filename, contentType } = await this.documentsService.generateDocument(dto);

            res.set({
                'Content-Type': contentType,
                'Content-Disposition': `attachment; filename="${filename}"`,
            });

            stream.pipe(res);
        } catch (error) {
            if (error.message.includes('Template not found')) {
                throw new BadRequestException(error.message);
            }
            throw error;
        }
    }
}
