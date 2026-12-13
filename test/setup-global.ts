// {{ remrg:task Global setup and teardown for Vitest }}

import { Database } from '@riao/dbal';
import { env } from '@/env';
import { log } from '@/log';
import { initTestDb } from './init-test-db';
import { Server } from '@/api/server';
import { maindb } from '../database/main';
import RoleSeed from '../database/main/seeds/create-authorization-roles';
import CreatePrincipalsSeed from '../database/main/seeds/create-principals-seed';

let testServer: Server;
let db: Database;

export async function setup() {
	// Global setup
	log.info('Setting up test environment...', env.NODE_ENV);

	db = await initTestDb({
		testConnectionOptions: { database: env.MAIN_DB_NAME },
	});

	log.info('Seeding authorization roles and principals...');
	const roleSeed = new RoleSeed(maindb);
	await roleSeed.up();
	await new CreatePrincipalsSeed(maindb).up();

	log.info(`Starting test server on port ${env.API_PORT}...`);
	testServer = new Server(env.API_PORT);
	await testServer.start();
}

export async function teardown() {
	// Global teardown: Stop server and close database
	await testServer.stop();

	if (db) {
		await db.disconnect();
	}
}
