import { AppConfig, configure } from 'ts-appconfig';

/**
 * Test Environment Variables Schema
 */
export class TestEnvironment extends AppConfig {}

/**
 * Load & export environment variables
 */
export const testEnv: TestEnvironment = configure(TestEnvironment, {
	relativePath: '.env.test',
});
