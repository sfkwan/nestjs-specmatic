FROM ghcr.io/pnpm/pnpm:12.31.0-alpine
RUN apk add --no-cache git
RUN pnpm runtime set node 24.24.0 -g