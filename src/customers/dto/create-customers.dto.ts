import { IsEmail, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateCustomersDto {
    @IsNotEmpty({ message: "Nama harus diisi" })
    @IsString({ message: "Nama harus berupa teks" })
    @MaxLength(150, { message: "Nama maksimal 150 karakter" })
    readonly name: string;

    @IsNotEmpty({ message: "Email harus diisi" })
    @IsEmail({}, { message: "Format email tidak valid" })
    @MaxLength(150, { message: "Email maksimal 150 karakter" })
    readonly email: string;

    @IsNotEmpty({ message: "Nomor HP harus diisi" })
    @IsString({ message: "Nomor HP harus berupa teks" })
    @MaxLength(20, { message: "Nomor HP maksimal 20 karakter" })
    readonly phone: string;
}