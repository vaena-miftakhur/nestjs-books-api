import { IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class CreatePermissionsDto {
    @IsNotEmpty({ message: "Nama permission harus diisi" })
    @IsString({ message: "Nama permission harus berupa teks" })
    @MaxLength(65, { message: "Nama permission maksimal 65 karakter" })
    readonly name: string;

    @IsOptional()
    @IsString({ message: "Deskripsi harus berupa teks" })
    readonly description?: string;
}