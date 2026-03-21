FROM node AS base
WORKDIR /usr/local/app

FROM base AS backend-dev
COPY package.json package-lock.json ./
RUN npm ci
COPY packages ./packages
CMD ["npm", "run", "dev"]
