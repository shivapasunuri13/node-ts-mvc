import { DataSource } from "typeorm";
import config from "../config";
import * as Entities from "../entities";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: config.db.host,
  port: config.db.port,
  username: config.db.username,
  password: config.db.password,
  database: config.db.database,

  synchronize: false,
  entities: Object.values(Entities),
  migrations: [__dirname + "/../migrations/*.{js,ts}"],
  logging: true,
});
