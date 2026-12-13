import { AppConfig, configure } from 'ts-appconfig';

/**
 * Test Environment Variables Schema
 */
export class TestEnvironment extends AppConfig {
	readonly API_URL = 'http://127.0.0.1:${API_PORT}';
}

/**
 * Load & export environment variables
 */
export const testEnv: TestEnvironment = configure(TestEnvironment, {
	relativePath: '.env.test',
});
