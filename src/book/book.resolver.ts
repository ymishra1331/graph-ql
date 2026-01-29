import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { BookService } from './book.service';
import { Book } from './model/book.model';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';

@Resolver(() => Book)
export class BookResolver {
  constructor(private readonly bookService: BookService) {}

  @Query(() => [Book])
  async getAllBooks() {
    return this.bookService.findAll();
  }

  @Query(() => Book, { nullable: true })
  async getBook(@Args('id') id: string) {
    return this.bookService.findOne(id);
  }

  @Mutation(() => Book)
  async createBook(
    @Args('input') input: CreateBookInput,
  ) {
    return this.bookService.create(input);
  }

  @Mutation(() => Book)
  async updateBook(
    @Args('input') input: UpdateBookInput,
  ) {
    return this.bookService.update(input);
  }

  @Mutation(() => Book)
  async deleteBook(@Args('id') id: string) {
    return this.bookService.remove(id);
  }
}
