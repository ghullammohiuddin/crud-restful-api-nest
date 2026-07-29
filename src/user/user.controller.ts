import { Controller, Get, Param } from '@nestjs/common';

@Controller('user')
export class UserController {
    @Get('/david')
    getUsers(@Param('id') id: number){
        return {id: 1, user: "david"}
    }
}
