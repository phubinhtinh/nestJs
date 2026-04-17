import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('phudepzai')
export class AppController {
  // constructor(private readonly appService: AppService) {}
  private readonly appService: AppService; // readonly chỉ được đọc đéo được sửa
  constructor(appService: AppService) {
    this.appService = appService;
  }
}
