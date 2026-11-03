import  { IsNotEmpty, IsString, MaxLength } from "class-validator"

export class CreateAuthorsDto {
    @IsNotEmpty({ message: "Nama penulis harus diisi" })
    @IsString({ message: "Nama penulis harus berupa teks" })
    @MaxLength(150, { message: "Nama penulis maksimal 150 karakter" })
    readonly name: string;
}