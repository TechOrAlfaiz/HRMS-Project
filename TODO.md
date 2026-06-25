# HRMS Production Readiness TODO List

This document outlines the tasks required to complete the HRMS project for production.

## Architectural Discrepancy & Path Selection
> [!IMPORTANT]
> The workspace contains a **Next.js frontend** and a **C# ASP.NET Core 10.0 Web API / Hot Chocolate GraphQL backend**.
> However, your request mentions a **Node.js + Express backend**.
> Please choose one of the following paths. The tasks below assume completing the existing **C# backend** (recommended for speed and stability, as it has shared database and infrastructure layers ready).

---

## 🛠️ Phase 1: Security & Authentication (High Priority)
Before any other module can be secured, user login and token management must be functional.

- [x] **Backend: Implement User Entity & Database Schema**
  - Create the `User` class (inheriting from `BaseEntity`) under `Shared` or `Modules/UserFeature`.
  - Define user fields (Email, PasswordHash, Role, Department, Designation, Status, etc.).
  - Implement a mapping configuration for Entity Framework (`UserEntityConfigurator`).
- [x] **Backend: Add Password Hashing & JWT/Refresh Token Services**
  - Add BCrypt or ASP.NET Identity password hashing helpers.
  - Implement JWT token generator (AccessToken and RefreshToken) using configuration key/issuer.
- [x] **Backend: Implement Auth REST Controllers**
  - Create `AuthController` under `HRMS.API/Controllers`.
  - Implement `/auth/login` endpoint (validates credentials, returns JWT & Refresh tokens, sets HttpOnly cookies).
  - Implement `/auth/refresh` endpoint (validates refresh token, issues new tokens).
- [x] **Backend: Wire up JWT Authentication Middleware**
  - Configure `AddAuthentication(JwtBearerDefaults.AuthenticationScheme)` and `AddJwtBearer(...)` in `Startup.cs`.
  - Register `app.UseAuthentication()` and `app.UseAuthorization()` in the middleware pipeline.
- [x] **Frontend: Complete Auth Integration**
  - Toggle `NEXT_PUBLIC_DISABLE_AUTH=false` in environment config.
  - Test `/auth/login` and `/auth/refresh` calls via `authService.ts`.
  - Verify that `middleware.ts` correctly blocks unauthorized users and redirects them to `/login`.

---

## 📦 Phase 2: Complete Backend Modules
Build out the missing backend functionality under the modular monolithic architecture.

### 1. User Management (`UserFeature`)
- [x] Create repository interface `IUserRepository` and class `UserRepository` extending `PostgresDbRepository<User>`.
- [x] Register repository in `RepositoryRegistration.cs`.
- [x] Implement MediatR queries/mutations for User actions (Get User, Create User, Update User, Delete User).
- [x] Create GraphQL Query/Mutation resolvers (`UserQuery`, `UserMutation`) extending root GraphQL queries.
- [x] Register GraphQL resolvers in `GraphQLModuleRegistration.cs`.

### 2. Service Request Management (`ServiceRequestFeature`)
- [x] Create `ServiceRequest` entity (Id, RequestType, Details, Status, RequesterUserId, AssignedToUserId, etc.).
- [x] Implement EF configurator (`ServiceRequestEntityConfigurator`) and repository.
- [x] Register repository and wire up MediatR handlers.
- [x] Add GraphQL resolvers (`ServiceRequestQuery`, `ServiceRequestMutation`) and register them in `GraphQLModuleRegistration.cs`.

---

## 🎨 Phase 3: Connect Frontend Pages (Replace Mock States)
Hook up the dashboard pages to the GraphQL/REST backend, replacing client-only mock states.

- [x] **Dashboard (`/dashboard` & `/attendance`)**
  - Connect "Mark Attendance" button to create an attendance record.
  - Connect working hours and clock state indicators to backend database tracking.
- [x] **Leave Request (`/leave`)**
  - Fetch user leave balances (Available, Used, Pending).
  - Submit leave requests using a new leave mutation.
- [x] **Payroll (`/payroll`)**
  - Bind payslip details (Salary, Tax, Net Pay) to database records.
  - Set up secure PDF download/generation endpoint.
- [x] **AI Copilot (`/ai-copilot`)**
  - Connect the message input to an LLM service or a backend query processor (or simple search resolver).
- [x] **Analytics, Documents, Performance, Training**
  - Bind each screen's graphs and lists to their respective database tables.

---

## 🚀 Phase 4: Production Hardening
- [x] **Database Migrations**
  - Transition from `context.Database.EnsureCreated()` to EF Core Migrations for schema updates without data loss.
- [x] **Azure Deployment Readiness**
  - Set up Azure Key Vault secrets (`Keys` secret) correctly in production.
  - Configure Application Insights environment connection strings.
- [x] **CORS & Domain Configurations**
  - Restrict `AllowedOrigins` in `appsettings.json` to production domains only.
- [x] **Error Handling & Validations**
  - Ensure API exception responses are sanitized in production (suppress detailed exceptions via `GraphQL:IncludeExceptionDetails: false`).
