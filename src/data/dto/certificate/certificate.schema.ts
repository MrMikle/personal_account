import { z } from 'zod';

import { enumDtoSchema } from '../common';
import { fileDtoSchema } from '../file';

import { certificateReceiveTypeDtoSchema } from './certificate-receive-type.schema';
import { certificateStaffTypeDtoSchema } from './certificate-staff-type.schema';
import { certificateStatusDtoSchema } from './certificate-status.schema';
import { certificateTypeDtoSchema } from './certificate-type.schema';
import { certificateUserTypeDtoSchema } from './certificate-user-type.schema';

const nullableCertificateTypeDtoSchema = z.preprocess((value) => {
    const result = certificateTypeDtoSchema.safeParse(value);

    return result.success ? value : null;
}, certificateTypeDtoSchema.nullable());

const nullableCertificateStaffTypeDtoSchema = z.preprocess((value) => {
    const result = certificateStaffTypeDtoSchema.safeParse(value);

    return result.success ? value : null;
}, certificateStaffTypeDtoSchema.nullable());

const nullableEnumDtoSchema = z.preprocess((value) => {
    const result = enumDtoSchema.safeParse(value);

    return result.success ? value : null;
}, enumDtoSchema.nullable());

const nullableFileDtoSchema = z.preprocess((value) => {
    const result = fileDtoSchema.safeParse(value);

    return result.success ? value : null;
}, fileDtoSchema.nullable());

export const certificateDtoSchema = z.object({
    id: z.uuid(),

    status: certificateStatusDtoSchema,
    statusEnumDto: enumDtoSchema,

    type: nullableCertificateTypeDtoSchema,
    typeEnumDto: nullableEnumDtoSchema,

    staffType: nullableCertificateStaffTypeDtoSchema,
    staffTypeEnumDto: nullableEnumDtoSchema,

    userType: certificateUserTypeDtoSchema,
    userTypeEnumDto: enumDtoSchema,

    certificateFile: nullableFileDtoSchema,
    signatureFile: nullableFileDtoSchema,

    dateOfForming: z.iso.datetime().nullable(),

    receiveType: certificateReceiveTypeDtoSchema,
    receiveTypeEnumDto: enumDtoSchema,
});
