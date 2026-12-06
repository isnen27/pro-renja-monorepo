import { Controller, Get, Post, Patch, Delete, Body, Param, Query, ParseIntPipe } from '@nestjs/common';
import { UsersService, type UserDto } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body() dto: UserDto) {
    return this.usersService.create(dto);
  }

  @Post('sync')
  sync(@Body() body: { users: UserDto[] }) {
    return this.usersService.syncUsers(body.users || []);
  }

  @Post('login')
  login(@Body() body: { identifier: string; password: string; deviceId?: string }) {
    return this.usersService.login(body.identifier, body.password, body.deviceId);
  }

  @Get('sessions/:identifier')
  getSessionsByIdentifier(
    @Param('identifier') identifier: string,
    @Query('deviceId') deviceId?: string,
  ) {
    return this.usersService.getActiveSessionCount(identifier, deviceId);
  }

  @Get(':id/sessions')
  getSessions(
    @Param('id', ParseIntPipe) id: number,
    @Query('deviceId') deviceId?: string,
  ) {
    return this.usersService.getActiveSessionCount(id, deviceId);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<UserDto>) {
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }
}
