# Etapa de construcción
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install --production

# Etapa final
FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY src/ ./src/
COPY swagger.js ./

EXPOSE 8080

ENV NODE_ENV=production
ENV PORT=8080

CMD ["node", "src/main.js"]