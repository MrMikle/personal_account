import type { UploadedFile } from '../model';

export interface FileRepository {
    upload(file: File): Promise<UploadedFile>;
    download(id: string): Promise<Blob>;
}
