import { Injectable, NotFoundException } from '@nestjs/common';
import { Books } from './entities/books-entity.js';
import { CreateBookDto } from './dto/create-books.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()//decorator untuk menandai kelas ini sebagai provider yang dapat di-inject ke dalam controller atau service lain
export class BooksService {
    constructor(
        @InjectRepository(Books) private readonly bookRepository: Repository<Books>
    ){}

    //mencari semua data buku
    async findAll(): Promise<Books[]> {
        return await this.bookRepository.find({
            order:{createdAt:'DESC'}
        })
    }

    //menyimpan data buku baru
    async create(book: CreateBookDto): Promise<Books> {
       const newBook = this.bookRepository.create(book)

       return await this.bookRepository.save(newBook)
    }

    //menampilkan data buku berdasarkan id
    async findById(id: string): Promise<Books> {
        const book = await this.bookRepository.findOneBy({id})

        //jika tidak
        if(!book){
            //tampilkan error
            throw new NotFoundException(`Buku ${id} tidak ditemukan`)
        }
        return book
    }

    //update data buku berdasarkan id
    async update(id: string, updateBook: CreateBookDto) : Promise<Books> {
        const book = await this.findById (id)

        const updatedBook = this.bookRepository.merge(book, updateBook);
        
        return await this.bookRepository.save(updatedBook);
    }

    //hapus data buku berdasarkan id
    async remove(id: string): Promise<{message:string, deletedId:string}> {
        await this.findById(id)

        await this.bookRepository.softDelete(id)

        return{
            message:`Buku ${id} berhasil dihapus`,
            deletedId:id
        }
    }
}

