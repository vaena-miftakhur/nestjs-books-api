import { IsNotEmpty, IsUUID } from "class-validator";

export class CreateBookAuthorsDto {
    @IsNotEmpty({ message: "Book ID harus diisi" })
    @IsUUID("4", { message: "Book ID harus berupa UUID" })
    readonly book_id: string;

    @IsNotEmpty({ message: "Author ID harus diisi" })
    @IsUUID("4", { message: "Author ID harus berupa UUID" })
    readonly author_id: string;
}