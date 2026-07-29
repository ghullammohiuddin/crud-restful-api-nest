import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { ProductsModule } from './products/products.module';
import { StudentModule } from './student/student.module';

@Module({
  imports: [ProductsModule, StudentModule],
  controllers: [AppController, UserController],
  providers: [AppService],
})
export class AppModule {}
