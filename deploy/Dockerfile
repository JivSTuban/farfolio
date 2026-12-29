FROM node:24-bookworm-slim AS build
LABEL portfolio=build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && npm run lint && npm test && npm prune --omit=dev && chmod -R a+rX .

FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist dist
COPY --from=build /app/server server
COPY --from=build /app/node_modules node_modules
COPY --from=build /app/package.json /app/vercel.json ./
USER node
CMD ["node", "--permission", "--allow-fs-read=/app", "server/host.js"]
