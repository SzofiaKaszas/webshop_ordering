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
    let errors: string[] = [];

    switch (parseInt(dto.id)) {
      case 0:
        return { chosenProduct: "szék", errors }
      case 1:
        return { chosenProduct: "asztal", errors }
      case 2:
        return { chosenProduct: "szekrény", errors }
    }
  }

  @Post('buyinf')
  buyerInformation(@Body() dto: BuyerInformation, @Res() res: Response) {
    let errors: string[] = [];


    if (dto.name == '' || dto.billingAddress == '' || dto.shippingAddress == '' ||
      dto.cardNumber == '' || dto.expirationDate == '' || dto.cvc == ''
    ) {
      errors.push("Minden csillagozottat ki kell tölteni");
    }

    if (!dto.name.trim().includes(' ')) {
      errors.push("Teljes nevet adjon meg");
    }

    const regexCardnum = /^\d{4}-\d{4}-\d{4}-\d{4}$/;

    if (!regexCardnum.test(dto.cardNumber)) {
      errors.push("A bankkártyaszám formátuma hibás (XXXX-XXXX-XXXX-XXXX)");
    }

    const regexExp = /^\d{2}\/\d{2}$/;

    if (!regexExp.test(dto.expirationDate)) {
      errors.push("A lejárati dátum formátuma hibás (HH/ÉÉ)");
    }

    const [monthStr, yearStr] = dto.expirationDate.split('/');
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);

    const expirationDate = new Date(2000 + year, month, 0);
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (expirationDate < now) {
      errors.push("A kártya lejárt!");
    }

    if (dto.cvc.length != 3) {
      errors.push("Érvényes cvc-t adj meg")
    }

    if (errors.length === 0) {
      res.redirect('/success')
    }
    else {
      dto.cvc = '';
      dto.expirationDate = '';
      dto.cardNumber = '';

      return res.render('buy', {
        chosenProduct: dto.product,
        errors,
        values: {
          name: dto.name,
          billingAddress: dto.billingAddress,
          shippingAddress: dto.shippingAddress,
          coupon: dto.coupon,
        },
      })
    }
  }

  @Get('success')
  @Render('success')
  buyerSuccess() {

  }
}
