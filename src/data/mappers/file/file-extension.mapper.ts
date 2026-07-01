import { FileExtension } from '@/domain/file';

import { FileExtensionDto } from '@/data/dto/file';

const fileExtensionMap: Record<FileExtensionDto, FileExtension> = {
    NotDefined: FileExtension.NotDefined,
    Doc: FileExtension.Doc,
    Docx: FileExtension.Docx,
    Bmp: FileExtension.Bmp,
    Gif: FileExtension.Gif,
    Jpeg: FileExtension.Jpeg,
    Jpg: FileExtension.Jpg,
    Png: FileExtension.Png,
    Pdf: FileExtension.Pdf,
    Rar: FileExtension.Rar,
    Xls: FileExtension.Xls,
    Xlsx: FileExtension.Xlsx,
    Zip: FileExtension.Zip,
    Txt: FileExtension.Txt,
    Heic: FileExtension.Heic,
    Heif: FileExtension.Heif,
    Sig: FileExtension.Sig,
};

export function mapFileExtensionDtoToFileExtension(extension: FileExtensionDto): FileExtension {
    return fileExtensionMap[extension];
}
