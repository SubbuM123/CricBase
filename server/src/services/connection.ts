import path from 'path';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const DB_HOST = process.env.DB_HOST;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;
const DB_PORT = process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306;

if (!DB_HOST || !DB_USER || !DB_NAME) {
	console.warn('Database environment variables are not fully configured. Check server/.env');
}

console.log(`DB connecting to ${DB_HOST}:${DB_PORT}`);

const pool = mysql.createPool({
	host: DB_HOST,
	user: DB_USER,
	password: DB_PASSWORD,
	database: DB_NAME,
	port: DB_PORT,
	waitForConnections: true,
	connectionLimit: 10,
	queueLimit: 0,
});

export default pool;

// helper to run queries with typed return
export async function query<T = any>(sql: string, params?: any[]): Promise<T> {
	const [rows] = await pool.query(sql, params);
	return rows as T;
}
