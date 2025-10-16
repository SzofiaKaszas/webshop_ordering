import { Injectable } from '@nestjs/common';

export interface Product {
  id: number,
  name: string,
  pictureUrl: string,
  price: number
}

const products: Product[] = [
  { id: 0, name: "szék", pictureUrl: "https://www.butormirek.hu/13184/fa-szek-tolgyfabol.jpg", price: 15000 },
  { id: 1, name: "asztal", pictureUrl: "https://fenyobutor24.hu/img/91728/31369/512x512,r/31369.webp?time=1716559869", price: 20000 },
  { id: 2, name: "szekrény", pictureUrl: "https://butornagy.hu/wp-content/uploads/2025/01/simple-4d2w-sonoma.jpg", price: 25000 }
]

@Injectable()
export class AppService {

  getProducts(): Product[] {
    return products as Product[];
  }
}
