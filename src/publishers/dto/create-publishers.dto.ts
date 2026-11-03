import { IsNotEmpty, IsString, MaxLength } from "class-validator"

export class CreatePublishersDto{
    @IsNotEmpty({ message: "Nama Penerbit harus diisi" })
    @IsString({ message: "Nama Penerbit harus berupa teks" })
    @MaxLength(150, { message: "Nama Penerbit maksimal 150 karakter" })
    readonly name: string;
}