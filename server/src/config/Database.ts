import path from "path";
import dotenv from "dotenv";
import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
    process.env.MYSQL_DATABASE,
    process.env.MYSQL_USERNAME,
    process.env.MYSQL_PASSWORD,
    {
        host: process.env.MYSQL_HOST,
        dialect: "mysql",
    },
);

export async function connectDB() {
    try {
        await sequelize.sync();
        console.log("Database Connection Successful");
    } catch (error) {
        const e = error as Error;
        console.error(e);
        return;
    }
}

export default sequelize;
