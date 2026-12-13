import { maindb } from '../database/main';
import { env } from '@/env';

// Add this flag to run app's register/teardown
export const bootstrap = true;

/**
 * Do something!
 */
export default async function example(): Promise<void> {
	await maindb.getDataDefinitionRepository().createDatabase({
		name: env.MAIN_DB_NAME,
	});
}
