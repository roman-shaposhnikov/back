.PHONY: start dev \
        fastify-build fastify-watch fastify-start fastify-dev fastify-dev-start fastify-test \
        nest-build nest-format nest-start nest-start-dev nest-start-debug nest-start-prod \
        nest-lint nest-test nest-test-watch nest-test-cov nest-test-debug nest-test-e2e

# Root
start:
	tsx run.ts

dev:
	tsx --env-file='.env' run.ts

# Fastify
fastify-build:
	cd packages/fastify && tsc

fastify-watch:
	cd packages/fastify && tsc -w

fastify-start: fastify-build
	cd packages/fastify && fastify start -l info dist/app.js

fastify-dev: fastify-build
	cd packages/fastify && concurrently -k -p "[{name}]" -n "TypeScript,App" -c "yellow.bold,cyan.bold" "tsc -w" "fastify start --ignore-watch=.ts$$ -w -l info -P dist/app.js"

fastify-dev-start:
	cd packages/fastify && fastify start --ignore-watch=.ts$$ -w -l info -P dist/app.js

fastify-test: fastify-build
	cd packages/fastify && tsc -p test/tsconfig.json && c8 node --test -r ts-node/register "test/**/*.ts"

# Nest
nest-build:
	cd packages/nest && nest build

nest-format:
	cd packages/nest && prettier --write "src/**/*.ts" "test/**/*.ts"

nest-start:
	cd packages/nest && nest start

nest-start-dev:
	cd packages/nest && nest start --watch

nest-start-debug:
	cd packages/nest && nest start --debug --watch

nest-start-prod:
	cd packages/nest && node dist/main

nest-lint:
	cd packages/nest && eslint "{src,apps,libs,test}/**/*.ts" --fix

nest-test:
	cd packages/nest && jest

nest-test-watch:
	cd packages/nest && jest --watch

nest-test-cov:
	cd packages/nest && jest --coverage

nest-test-debug:
	cd packages/nest && node --inspect-brk -r tsconfig-paths/register -r ts-node/register node_modules/.bin/jest --runInBand

nest-test-e2e:
	cd packages/nest && jest --config ./test/jest-e2e.json
