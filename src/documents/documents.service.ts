import { Injectable, NotFoundException, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { GenerateDocumentDto } from './dto/generate-document.dto';
import * as fs from 'fs';
import * as path from 'path';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const Handlebars = require('handlebars');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const PdfPrinter = require('pdfmake');
import { Readable } from 'stream';

@Injectable()
export class DocumentsService {
    private readonly templatesDir = path.join(process.cwd(), 'dist', 'templates');

    async generateDocument(dto: GenerateDocumentDto): Promise<{ stream: Readable; filename: string; contentType: string }> {
        const { templateId, version, format, data } = dto;

        if (format === 'html') {
            const templatePath = path.join(this.templatesDir, version, `${templateId}.hbs`);
            if (!fs.existsSync(templatePath)) {
                throw new NotFoundException(`Template ${templateId} version ${version} not found`);
            }
            const templateContent = fs.readFileSync(templatePath, 'utf-8');
            const template = Handlebars.compile(templateContent);
            const html = template(data);
            const stream = Readable.from(html);
            return {
                stream,
                filename: `${templateId}-${version}.html`,
                contentType: 'text/html',
            };
        } else {
            // PDF Generation using pdfmake
            const templatePath = path.join(this.templatesDir, version, `${templateId}.pdf.js`);
            if (!fs.existsSync(templatePath)) {
                throw new NotFoundException(`Template ${templateId} version ${version} not found for PDF format`);
            }

            // eslint-disable-next-line @typescript-eslint/no-require-imports
            const templateFn = require(templatePath);
            const docDefinition = templateFn(data);

            const fonts = {
                Roboto: {
                    normal: 'Helvetica',
                    bold: 'Helvetica-Bold',
                    italics: 'Helvetica-Oblique',
                    bolditalics: 'Helvetica-BoldOblique'
                }
            };

            const printer = new PdfPrinter(fonts);
            const pdfDoc = printer.createPdfKitDocument(docDefinition);
            const stream = new Readable().wrap(pdfDoc);
            pdfDoc.end();

            return {
                stream,
                filename: `${templateId}-${version}.pdf`,
                contentType: 'application/pdf',
            };
        }
    }
}
