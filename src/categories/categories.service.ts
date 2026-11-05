import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categories } from './entities/categories-entity.js';
import { CreateCategoriesDto } from './dto/create-categories.dto.js';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Categories)
        private categoryRepository: Repository<Categories>
    ){}

    //mencari semua data kategori
    async findAll(): Promise<Categories[]> {
        return await this.categoryRepository.find({
            order:{createdAt:'DESC'}
        })
    }

    //mencari data category berdasarkan id
    async findOne(id: string): Promise<Categories> {
        const category = await this.categoryRepository.findOne({
            where: { id }
        })

        //jika tidak
        if(!category){
            //tampilkan error
            throw new NotFoundException(`Kategori ${id} tidak ditemukan`)
        }
        return category
    }

    //membuat data kategori baru
    async create(category: CreateCategoriesDto): Promise<Categories> {
        const newCategory = this.categoryRepository.create(category)
    
        return await this.categoryRepository.save(newCategory)
    }

    //mengupdate data kategori berdsarkan id
    async update(id: string, updateCategory: CreateCategoriesDto) : Promise<Categories> {
        const category = await this.findOne(id)
    
        const updatedCategory = this.categoryRepository.merge(category, updateCategory);
            
        return await this.categoryRepository.save(updatedCategory);
    }

    //menghapus data kategori berdasarkan id
    async remove(id: string): Promise<{message:string, deletedId:string}> {
        await this.findOne(id)

        await this.categoryRepository.softDelete(id)

        return{
            message:`Kategori ${id} berhasil dihapus`,
            deletedId:id
        }
    }
}
