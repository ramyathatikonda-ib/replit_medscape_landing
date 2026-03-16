FROM node:18-alpine AS base

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json

FROM base AS client-deps
WORKDIR /app/client
RUN pnpm install --frozen-lockfile 2>/dev/null || pnpm install

FROM base AS server-deps
WORKDIR /app/server
RUN pnpm install --frozen-lockfile 2>/dev/null || pnpm install

FROM base AS client-build
WORKDIR /app/client
COPY --from=client-deps /app/client/node_modules ./node_modules
COPY client/ .
RUN pnpm run build

FROM base AS server-build
WORKDIR /app/server
COPY --from=server-deps /app/server/node_modules ./node_modules
COPY server/ .
RUN pnpm run build

FROM node:18-alpine AS production

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

COPY server/package.json ./server/package.json
WORKDIR /app/server
RUN pnpm install --prod --frozen-lockfile 2>/dev/null || pnpm install --prod

WORKDIR /app

COPY --from=server-build /app/server/dist ./server/dist
COPY --from=client-build /app/client/dist ./client/dist

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:5000/health || exit 1

CMD ["node", "--experimental-specifier-resolution=node", "server/dist/index.js"]
