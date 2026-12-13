// {{ remrg:task Global setup and teardown for Vitest }}

import { Database } from '@riao/dbal';
import { log } from '@/log';
import { env } from '@/env';
import { initTestDb } from './init-test-db';

let db: Database;

export async function setup() {
	// Global setup
	log.info('Setting up test environment...', env.NODE_ENV);

	db = await initTestDb({
		testConnectionOptions: { database: env.MAIN_DB_NAME },
	});
}

export async function teardown() {
	// Global teardown
	if (db) {
		await db.disconnect();
	}
}
