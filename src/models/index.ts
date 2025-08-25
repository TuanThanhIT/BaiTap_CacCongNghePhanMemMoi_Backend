import { Sequelize, Options } from "sequelize";
import configFile from "../../config/config.json";
import { initUserModel, User } from "./user";

type NodeEnv = "development" | "test" | "production";
const env = (process.env.NODE_ENV as NodeEnv) || "development";

// config.json: chọn block theo env
const cfg = (configFile as any)[env] as Options & {
  username: string;
  password: string | null;
  database: string;
  use_env_variable?: string;
};

export const sequelize =
  cfg.use_env_variable && process.env[cfg.use_env_variable]
    ? new Sequelize(process.env[cfg.use_env_variable] as string, cfg)
    : new Sequelize(cfg.database, cfg.username, cfg.password || undefined, cfg);

// Khởi tạo models tại đây
const models = {
  User: initUserModel(sequelize),
};

export type DB = typeof models & { sequelize: Sequelize };
const db: DB = { ...models, sequelize };

export default db;
export { User };
