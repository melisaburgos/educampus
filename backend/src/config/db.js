import "dotenv/config";
import pg from "pg";

const {Pool} = pg;

if (!process.env.DATABASE_URL) {
    throw new Error("Falta DATABASE_URL");
}

export const pool = new Pool ({
    connectionString: process.env.DATABASE_URL,
    enableChannelBinding: true,
    connectionTimeoutMillis: 10000
});