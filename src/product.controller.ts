import { Controller, Get } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController{
  private readonly productService :ProductService;
  constructor(productService: ProductService){
    this.productService = productService;
  }

  @Get("findAll")
  findAll(){
    return this.productService.findAll();
  }
  @Get("findCoffe")
  findCoffe(){
    return this.productService.findCoffe();
  }
  @Get("findJuice")
  findJuice(){
    return this.productService.findJuice();
  }
}