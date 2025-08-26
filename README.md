
# HRIS POC (Keycloak + NestJS + React + MySQL)

This is a minimal proof-of-concept HRIS stack with:
- Keycloak for login (realm import provided)
- NestJS API with CRUD (Employees implemented; extend for Clients/Timesheets/Payroll)
- React (Vite) frontend with protected route
- MySQL via Docker

## Quick start
1) Start MySQL + Keycloak:
   docker compose up -d
   Keycloak: http://localhost:8080 (admin/admin)

2) Backend:
   cd backend
   cp .env.example .env
   npm i
   npm run start:dev

3) Frontend:
   cd frontend
   cp .env.example .env
   npm i
   npm run dev

Realm `hris-poc` is in keycloak/realm-export/hris-poc-realm.json
Users: adminuser/adminpass, employee1/employeepass
