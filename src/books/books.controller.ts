import { Controller, Delete, Get, Param, Post, Put, Patch, Body } from '@nestjs/common';
import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-books.dto.js';
import { Books } from './entities/books-entity.js';

@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

    //menampilkan semua data buku
    @Get()
    getBooks(){
        return this.booksService.findAll();
    }

    //menambahkan data buku baru
    @Post()
    CreateBooks(@Body() createBookDto: CreateBookDto){
        return this.booksService.create(createBookDto);
    }

    //menampilkan data buku berdasarkan id 1
    @Get(':id')
    getBooksById(@Param('id') id:string){
        return this.booksService.findById(id)
    }

    @Put(':id')
    UpdateBook(@Param('id') id:string, @Body() dto: CreateBookDto){
        return this.booksService.update(id, dto)
    }

    //hapus buku berdasarkan id
    @Delete(':id')
    delete(@Param('id') id:string){
        return this.booksService.remove(id)
    }
}
