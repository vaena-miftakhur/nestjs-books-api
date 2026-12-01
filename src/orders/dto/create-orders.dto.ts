import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsNotEmpty, IsNumber, IsString, IsUUID, MaxLength, Min, ValidateNested } from "class-validator";
import { CreateOrderItemsDto } from "../../order_items/dto/create-order_items.dto.js";

export class CreateOrdersDto {
    @IsNotEmpty({ message: "Customer ID harus diisi" })
    @IsUUID("4", { message: "Customer ID harus berupa UUID" })
    readonly customer_id: string;

    @IsNotEmpty({ message: "Nomor order harus diisi" })
    @IsString({ message: "Nomor order harus berupa teks" })
    @MaxLength(50, { message: "Nomor order maksimal 50 karakter" })
    readonly order_number: string;

    @IsNotEmpty({ message: "Status harus diisi" })
    @IsString({ message: "Status harus berupa teks" })
    @MaxLength(30, { message: "Status maksimal 30 karakter" })
    readonly status: string;

    @IsNotEmpty({ message: "Total harus diisi" })
    @IsNumber({ maxDecimalPlaces: 2 }, { message: "Total harus berupa angka (maks 2 desimal)" })
    @Min(0, { message: "Total tidak boleh negatif" })
    readonly total_amount: number;

    @IsNotEmpty() @IsString() @MaxLength(100)
    readonly shippingRecipientName: string;

    @IsNotEmpty() @IsString() @MaxLength(20)
    readonly shippingPhone: string;

    @IsNotEmpty() @IsString()
    readonly shippingAddress: string;

    @IsNotEmpty() @IsString() @MaxLength(100)
    readonly shippingCity: string;

    @IsNotEmpty() @IsString() @MaxLength(10)
    readonly shippingPostalCode: string;

    @IsArray({ message: "Items harus berupa array" })
    @ArrayMinSize(1, { message: "Minimal 1 produk" })
    @ValidateNested({ each: true })
    @Type(() => CreateOrderItemsDto)
    readonly items: CreateOrderItemsDto[];
}