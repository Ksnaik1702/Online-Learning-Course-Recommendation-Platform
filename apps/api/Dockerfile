FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
RUN npx prisma generate && npm run build
RUN npm prune --omit=dev && npx prisma generate
EXPOSE 3001
CMD ["sh","-c","npx prisma db push && node dist/prisma/seed.js && node dist/src/main.js"]
