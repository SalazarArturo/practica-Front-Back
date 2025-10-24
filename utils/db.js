const {Pool} = require('pg');
require('dotenv').config();

class Database{
    constructor(){
        if(!Database.instance){
            this.pool = new Pool({

                host: process.env.DB_HOST,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                port: process.env.DB_PORT
            });
            Database.instance = this;
        }
        return Database.instance
    }
    query(text, params) {
        return this.pool.query(text, params);
    }
}
const dataBase = new Database();
Object.freeze(dataBase);
module.exports = dataBase;