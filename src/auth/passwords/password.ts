export interface Password {
	id: string;
	principal_id: string;
	password_hash: string;
	created_at: Date;
	deactivated_at?: Date | null;
}
