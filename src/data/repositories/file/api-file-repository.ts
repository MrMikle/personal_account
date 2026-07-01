import type { FileRepository, UploadedFile } from '@/domain/file';

import { API_ROUTES, type AuthenticatedHttpClient, requestBlob } from '@/data/api';
import { fileResultDtoSchema } from '@/data/dto/file';
import { mapFileResultDtoToUploadedFile } from '@/data/mappers/file';

const FILE_FORM_DATA_FIELD_NAME = 'File';

export class ApiFileRepository implements FileRepository {
    public constructor(private readonly authenticatedHttpClient: AuthenticatedHttpClient) {}

    public async upload(file: File): Promise<UploadedFile> {
        const formData = new FormData();

        formData.append(FILE_FORM_DATA_FIELD_NAME, file);

        const response = await this.authenticatedHttpClient.request<unknown>(
            API_ROUTES.files.upload,
            {
                method: 'POST',
                body: formData,
            },
        );

        const fileResultDto = fileResultDtoSchema.parse(response);

        return mapFileResultDtoToUploadedFile(fileResultDto);
    }

    public async download(id: string): Promise<Blob> {
        return requestBlob(API_ROUTES.files.getById(id));
    }
}
