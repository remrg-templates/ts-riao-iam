import { afterAll, beforeAll } from 'vitest';
import { maindb } from '../database/main';

beforeAll(async () => {
	// File setup
	await maindb.init();
});

afterAll(async () => {
	// File teardown
	await maindb.disconnect();
});
