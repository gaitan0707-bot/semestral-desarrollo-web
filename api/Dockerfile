FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install
RUN npm install --save-dev @types/express

COPY . .

RUN npm run build

RUN npm install -g pm2 ts-node

# Install curl for healthcheck
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

EXPOSE 3000

CMD ["pm2-runtime", "ecosystem.config.js"]