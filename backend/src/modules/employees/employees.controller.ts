
import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Roles } from 'nest-keycloak-connect';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly service: EmployeesService) {}

  @Get()
  @Roles({ roles: ['user', 'admin'] })
  findAll() { return this.service.findAll(); }

  @Get(':id')
  @Roles({ roles: ['user', 'admin'] })
  findOne(@Param('id') id: string) { return this.service.findOne(Number(id)); }

  @Post()
  @Roles({ roles: ['admin'] })
  create(@Body() body: any) { return this.service.create(body); }

  @Put(':id')
  @Roles({ roles: ['admin'] })
  update(@Param('id') id: string, @Body() body: any) { return this.service.update(Number(id), body); }

  @Delete(':id')
  @Roles({ roles: ['admin'] })
  remove(@Param('id') id: string) { return this.service.remove(Number(id)); }
}
