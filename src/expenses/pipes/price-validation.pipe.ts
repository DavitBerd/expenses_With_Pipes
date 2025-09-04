import { PipeTransform, BadRequestException } from '@nestjs/common';

export class PriceValidationPipe implements PipeTransform {
  transform(value: unknown) {
    if (typeof value === 'object' && value !== null) {
      const obj = value as Record<string, unknown>;
      if (obj.price !== undefined && typeof obj.price !== 'number') {
        throw new BadRequestException('Price must be a number');
      }
    }
    return value;
  }
}
