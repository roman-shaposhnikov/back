FROM node:24 AS base
WORKDIR /usr/local/app

FROM base AS deps
COPY package.json package-lock.json ./
COPY packages/core/package.json ./packages/core/
COPY packages/dal/package.json ./packages/dal/
COPY packages/pure/package.json ./packages/pure/

FROM deps AS dev
RUN npm ci
COPY packages ./packages
CMD ["npm", "run", "dev"]

FROM deps AS prod
ENV NODE_ENV="production"

RUN npm ci --omit=dev && \
    npm cache clean --force

COPY packages/core ./packages/core
COPY packages/dal ./packages/dal
COPY packages/pure ./packages/pure
COPY init.ts run.ts ./

EXPOSE 3000
EXPOSE 5431

CMD ["npm", "start"]
