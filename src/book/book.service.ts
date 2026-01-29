import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';

@Injectable()
export class BookService {
    constructor (private prismaService : PrismaService){}

    create(data:CreateBookInput){
        return this.prismaService.book.create({data})
    }

    findAll(){
        return this.prismaService.book.findMany()
    }

    findOne(id:string){
        return this.prismaService.book.findUnique({
            where: { id },
         });
    }

    update(data: UpdateBookInput) {
        return this.prismaService.book.update({
            where: { id: data.id },
            data: {
                title: data.title,
                author:data.author,
            },
      });
    }
    remove(id:string){
        return this.prismaService.book.delete({
            where:{id}
        })
    }
    
}
