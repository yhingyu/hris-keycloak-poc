import { EmployeesService } from './employees.service';
export declare class EmployeesController {
    private readonly service;
    constructor(service: EmployeesService);
    findAll(): Promise<import("./employee.entity").Employee[]>;
    findOne(id: string): Promise<import("./employee.entity").Employee | null>;
    create(body: any): Promise<import("./employee.entity").Employee>;
    update(id: string, body: any): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
