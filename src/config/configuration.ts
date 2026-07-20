export interface ApplicationConfiguration {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
}

export interface DatabaseConfiguration {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  ssl: boolean;
}

export interface Configuration {
  app: ApplicationConfiguration;
  database: DatabaseConfiguration;
}

const configuration = (): Configuration => ({
  app: {
    port: Number(process.env.PORT),
    nodeEnv: process.env.NODE_ENV as string,
    corsOrigin: process.env.CORS_ORIGIN as string,
  },
  database: {
    host: process.env.DB_HOST as string,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME as string,
    password: process.env.DB_PASSWORD as string,
    database: process.env.DB_NAME as string,
    ssl: process.env.DB_SSL === 'true',
  },
});

export default configuration;