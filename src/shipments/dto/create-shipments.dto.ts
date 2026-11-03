import { IsDateString, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from "class-validator";

export class CreateShipmentsDto {
    @IsNotEmpty({ message: "Order ID harus diisi" })
    @IsUUID("4", { message: "Order ID harus berupa UUID" })
    readonly order_id: string;

    @IsNotEmpty({ message: "Kurir harus diisi" })
    @IsString({ message: "Kurir harus berupa teks" })
    @MaxLength(100, { message: "Kurir maksimal 100 karakter" })
    readonly courier: string;

    @IsOptional()
    @IsString({ message: "Nomor resi harus berupa teks" })
    @MaxLength(100, { message: "Nomor resi maksimal 100 karakter" })
    readonly tracking_number?: string;

    @IsNotEmpty({ message: "Status harus diisi" })
    @IsString({ message: "Status harus berupa teks" })
    @MaxLength(30, { message: "Status maksimal 30 karakter" })
    readonly status: string;

    @IsOptional()
    @IsDateString({}, { message: "Waktu kirim harus berupa tanggal valid" })
    readonly shipped_at?: string;

    @IsOptional()
    @IsDateString({}, { message: "Waktu diterima harus berupa tanggal valid" })
    readonly delivered_at?: string;
}