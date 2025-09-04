import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export type Expense = {
  id: number;
  name: string;
  price: number;
  category: string;
  createdAt: string;
};

export type ExpenseQuery = {
  price?: number;
  category?: string;
};

const filePath = path.join(__dirname, 'Expenses.json');

export function readExpenses(): Expense[] {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as Expense[];
}

export function writeExpenses(expenses: Expense[]) {
  fs.writeFileSync(filePath, JSON.stringify(expenses, null, 2));
}

@Injectable()
export class ExpensesService {
  getAll(query: ExpenseQuery): Expense[] {
    let expenses = readExpenses();

    if (query.price !== undefined) {
      expenses = expenses.filter((e) => e.price > query.price!);
    }

    if (query.category) {
      expenses = expenses.filter((e) => e.category === query.category);
    }

    if (expenses.length === 0) {
      throw new NotFoundException(
        'No expenses found matching the selected filters',
      );
    }

    return expenses;
  }

  getById(id: number): Expense {
    const expenses = readExpenses();
    const expense = expenses.find((e) => e.id === id);

    if (!expense) throw new NotFoundException('Expense not found');

    return expense;
  }

  create(expenseData: Omit<Expense, 'id' | 'createdAt'>): Expense {
    const expenses = readExpenses();

    const newExpense: Expense = {
      id: expenses.length ? expenses[expenses.length - 1].id + 1 : 1,
      ...expenseData,
      createdAt: new Date().toISOString(),
    };

    expenses.push(newExpense);
    writeExpenses(expenses);

    return newExpense;
  }

  update(
    id: number,
    updateData: Partial<Omit<Expense, 'id' | 'createdAt'>>,
  ): Expense {
    const expenses = readExpenses();
    const index = expenses.findIndex((e) => e.id === id);

    if (index === -1) throw new NotFoundException('Expense not found');

    expenses[index] = { ...expenses[index], ...updateData };
    writeExpenses(expenses);

    return expenses[index];
  }

  delete(id: number): Expense {
    const expenses = readExpenses();
    const index = expenses.findIndex((e) => e.id === id);

    if (index === -1) throw new NotFoundException('Expense not found');

    const deleted = expenses.splice(index, 1)[0];
    writeExpenses(expenses);

    return deleted;
  }
}
