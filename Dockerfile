FROM node:24 AS base
WORKDIR /usr/local/app

FROM base AS backend-dev
COPY package.json package-lock.json ./
RUN npm ci
COPY packages ./packages
CMD ["npm", "run", "dev"]

FROM base AS final
ENV NODE_ENV="production"

COPY --from=backend-dev /usr/local/app/package.json /usr/local/app/package-lock.json ./
COPY packages/core/package.json ./packages/core/
COPY packages/dal/package.json ./packages/dal/
COPY packages/pure/package.json ./packages/pure/
RUN npm ci --omit=dev && \
    npm cache clean --force

COPY packages/core ./packages/core
COPY packages/dal ./packages/dal
COPY packages/pure ./packages/pure
COPY init.ts run.ts ./

EXPOSE 3000
EXPOSE 5431

CMD ["npm", "start"]
