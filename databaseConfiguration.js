import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

let pool = new Pool({
   connectionString: process.env.database_url,
   ssl:{
    rejectUnauthorized: false,
   }
});
const result = await pool.query("SELECT NOW()");
console.log("connected")
console.log(result.rows[0])

export default pool;