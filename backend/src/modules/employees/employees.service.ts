
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employee.entity';

@Injectable()
export class EmployeesService {
  constructor(@InjectRepository(Employee) private repo: Repository<Employee>) {}

  findAll() { return this.repo.find(); }
  findOne(id: number) { return this.repo.findOne({ where: { id } }); }
  create(data: Partial<Employee>) { return this.repo.save(this.repo.create(data)); }
  update(id: number, data: Partial<Employee>) { return this.repo.update(id, data); }
  remove(id: number) { return this.repo.delete(id); }
}
