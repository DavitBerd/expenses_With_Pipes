import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  Body,
  Headers,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import type { Expense, ExpenseQuery } from './expenses.service';
import { PriceValidationPipe } from './pipes/price-validation.pipe';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Get()
  getAll(
    @Query() query: ExpenseQuery,
    @Headers('token') token?: string,
  ): Expense[] {
    if (!token) {
      throw new BadRequestException('Token is required in headers');
    }
    return this.expensesService.getAll(query);
  }

  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: number): Expense {
    return this.expensesService.getById(id);
  }

  @Post()
  create(
    @Body(new PriceValidationPipe()) body: Omit<Expense, 'id' | 'createdAt'>,
  ): Expense {
    return this.expensesService.create(body);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new PriceValidationPipe())
    body: Partial<Omit<Expense, 'id' | 'createdAt'>>,
  ): Expense {
    return this.expensesService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number): Expense {
    return this.expensesService.delete(id);
  }
}
