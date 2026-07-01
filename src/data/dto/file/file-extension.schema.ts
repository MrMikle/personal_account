import { z } from 'zod';

export const fileExtensionDtoSchema = z.enum([
    'NotDefined',
    'Doc',
    'Docx',
    'Bmp',
    'Gif',
    'Jpeg',
    'Jpg',
    'Png',
    'Pdf',
    'Rar',
    'Xls',
    'Xlsx',
    'Zip',
    'Txt',
    'Heic',
    'Heif',
    'Sig',
]);
