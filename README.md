# PitchIQ

PitchIQ 경기 데이터 API 초기 구조입니다.

현재 범위:

- 경기 데이터 CRUD
- 경기 목록 조회 및 필터링
- 헬스 체크

아직 포함하지 않는 범위:

- 실시간 기능
- AI 기능
- 로그인/인증

## 실행

```bash
npm install
npm run dev
```

기본 주소는 `http://localhost:3000` 입니다.

## Database

Prisma schema는 `prisma/schema.prisma`에 있습니다. 기본 개발 DB는 SQLite입니다.

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

## API

### Health

- `GET /health`

### Games

- `GET /api/v1/games`
- `GET /api/v1/games/:id`
- `POST /api/v1/games`
- `PATCH /api/v1/games/:id`
- `DELETE /api/v1/games/:id`

목록 조회 쿼리:

- `season`
- `team`
- `status`: `scheduled`, `completed`, `cancelled`
- `from`: ISO datetime
- `to`: ISO datetime
- `page`
- `limit`

생성 예시:

```json
{
  "season": "2026",
  "startsAt": "2026-05-01T10:00:00.000Z",
  "homeTeam": "Bears",
  "awayTeam": "Lions",
  "venue": "Seoul Dome",
  "status": "scheduled"
}
```

## 구조

```text
src/
  app.ts
  server.ts
  routes.ts
  common/
  config/
  modules/
    games/
      game.controller.ts
      game.repository.ts
      game.routes.ts
      game.schemas.ts
      game.service.ts
      game.types.ts
      repositories/
        in-memory-game.repository.ts
```

`game.repository.ts`는 저장소 계약만 정의합니다. 실제 DB를 붙일 때는 `GameRepository`를 구현하는 새 repository를 추가하고 `game.routes.ts`의 의존성 주입만 교체하면 됩니다.
