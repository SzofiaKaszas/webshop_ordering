import { Body, Controller, Get, Post, Query, Render, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from "express";

class ChosenProductId {
  id: string;
}

class BuyerInformation {
  product: string;
  name: string;
  billingAddress: string;
  shippingAddress: string;
  coupon: string;
  cardNumber: string;
  expirationDate: string;
  cvc: string;
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  @Render('index')
  writeProducts() {
    const products = this.appService.getProducts();
    return { products };
  }

  @Get('buy')
  @Render('buy')
  buyProduct(@Query() dto: ChosenProductId) {
    let error = "";

    switch (parseInt(dto.id)) {
      case 0:
        return { chosenProduct: "szék", error }
      case 1:
        return { chosenProduct: "asztal", error }
      case 2:
        return { chosenProduct: "szekrény", error }
    }
  }

  @Post('buyinf')
  buyerInformation(@Body() dto: BuyerInformation, @Res() res: Response) {
    let error: string = "";


    if (dto.name == '' || dto.billingAddress == '' || dto.shippingAddress == '' ||
      dto.cardNumber == '' || dto.expirationDate == '' || dto.cvc == ''
    ) {
      error = "Minden csillagozottat ki kell tölteni";
      return res.render('buy', {
        chosenProduct: dto.product, 
        error,                    
        values: {               
          name: dto.name,
          billingAddress: dto.billingAddress,
          shippingAddress: dto.shippingAddress,
          coupon: dto.coupon,
        },
      })
    }




    if (error != "") {
      res.redirect('/success')
    }
    else {
      dto.cvc = '';
      dto.expirationDate = '';
      dto.cardNumber = '';
    }
  }

  @Get('success')
  @Render('success')
  buyerSuccess() {

  }
}
