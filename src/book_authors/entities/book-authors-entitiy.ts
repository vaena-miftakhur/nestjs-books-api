import { Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { Books } from "../../books/entities/books-entity.js";
import { Authors } from "../../authors/entities/authors-entity.js";

@Entity({ name: 'book_authors' })
export class Book_authors {
    @PrimaryColumn({ type: 'uuid' })
    book_id: string;

    @PrimaryColumn({ type: 'uuid' })
    author_id: string;

    @ManyToOne(() => Books, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'book_id' })
    book: Books;

    @ManyToOne(() => Authors, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'author_id' })
    author: Authors;
}