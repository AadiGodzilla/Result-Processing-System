declare global {
    namespace NodeJS {
        interface ProcessEnv {
            PORT: number;
            MYSQL_HOST: string;
            MYSQL_DATABASE: string;
            MYSQL_USERNAME: string;
            MYSQL_PASSWORD: string;
            JWT_SECRET_KEY: string;
        }
    }
}

export {};
