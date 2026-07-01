import type { FileExtension } from '../enums';

export interface AppFile {
    id: string;
    name: string | null;
    extension: FileExtension;
    size: number;
}
