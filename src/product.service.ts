import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService{
  findAll(){
    return "Bạn in tất cả các danh sách";
  }
  findCoffe(){
    return "Bạn đã lấy sản phẩm cà phê";
  }
  findJuice(){
    return "Bạn đã lấy sản phẩm nước ép";
  }
}