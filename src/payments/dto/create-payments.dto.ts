import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, MaxLength, Min } from "class-validator";

export class CreatePaymentsDto {
    @IsNotEmpty({ message: "Order ID harus diisi" })
    @IsUUID("4", { message: "Order ID harus berupa UUID" })
    readonly order_id: string;

    @IsNotEmpty({ message: "Metode pembayaran harus diisi" })
    @IsString({ message: "Metode pembayaran harus berupa teks" })
    @MaxLength(50, { message: "Metode pembayaran maksimal 50 karakter" })
    readonly payment_method: string;

    @IsNotEmpty({ message: "Jumlah bayar harus diisi" })
    @IsNumber({ maxDecimalPlaces: 2 }, { message: "Jumlah bayar harus berupa angka (maks 2 desimal)" })
    @Min(0, { message: "Jumlah bayar tidak boleh negatif" })
    readonly amount: number;

    @IsNotEmpty({ message: "Status harus diisi" })
    @IsString({ message: "Status harus berupa teks" })
    @MaxLength(30, { message: "Status maksimal 30 karakter" })
    readonly status: string;

    @IsOptional()
    @IsDateString({}, { message: "Waktu bayar harus berupa tanggal valid" })
    readonly paid_at?: string;
}