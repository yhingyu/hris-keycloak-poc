
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KeycloakConnectModule } from 'nest-keycloak-connect';
import { Employee } from './modules/employees/employee.entity';
import { EmployeesModule } from './modules/employees/employees.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3306,
      username: process.env.DB_USER || 'hris',
      password: process.env.DB_PASS || 'hris',
      database: process.env.DB_NAME || 'hris',
      entities: [Employee],
      synchronize: true,
    }),
    KeycloakConnectModule.register({
      authServerUrl: process.env.KEYCLOAK_AUTH_SERVER || 'http://localhost:8080',
      realm: process.env.KEYCLOAK_REALM || 'hris-poc',
      clientId: process.env.KEYCLOAK_CLIENT_ID || 'hris-api',
      secret: process.env.KEYCLOAK_CLIENT_SECRET || 'hris-api-secret',
    }),
    EmployeesModule,
  ],
})
export class AppModule {}
