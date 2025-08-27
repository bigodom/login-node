# login-node


auth-api/
  src/
    app.ts
    server.ts
    config/
      env.ts
    db/
      prisma.ts
    domain/
      user/
        user.model.ts          # tipos de domínio (DTOs)
        user.service.ts        # regras de negócio
        user.controller.ts     # adapters HTTP
        user.router.ts         # rotas /v1/users
      auth/
        auth.controller.ts
        auth.router.ts
        auth.service.ts
        auth.types.ts
    middlewares/
      error-handler.ts
      auth.ts                  # authenticate + authorize
    schemas/
      user.schema.ts           # zod para validação
      auth.schema.ts
    utils/
      http.ts                  # helpers p/ erro padronizado
  tests/
    auth.spec.ts
    users.spec.ts
  prisma/
    schema.prisma
    seed.ts
  .env
  .env.example
  package.json
  tsconfig.json
