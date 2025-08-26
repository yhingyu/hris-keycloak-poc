"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const nest_keycloak_connect_1 = require("nest-keycloak-connect");
const employee_entity_1 = require("./modules/employees/employee.entity");
const employees_module_1 = require("./modules/employees/employees.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: process.env.DB_HOST || 'localhost',
                port: Number(process.env.DB_PORT) || 3306,
                username: process.env.DB_USER || 'hris',
                password: process.env.DB_PASS || 'hris',
                database: process.env.DB_NAME || 'hris',
                entities: [employee_entity_1.Employee],
                synchronize: true,
            }),
            nest_keycloak_connect_1.KeycloakConnectModule.register({
                authServerUrl: process.env.KEYCLOAK_AUTH_SERVER || 'http://localhost:8080',
                realm: process.env.KEYCLOAK_REALM || 'hris-poc',
                clientId: process.env.KEYCLOAK_CLIENT_ID || 'hris-api',
                secret: process.env.KEYCLOAK_CLIENT_SECRET || 'hris-api-secret',
            }),
            employees_module_1.EmployeesModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map