import "reflect-metadata";
import app from "./app";
import { AppDataSource } from "./database/datasource";
import config from "./config";

const PORT = config.port || 3000;

async function start() {
  try {
    await AppDataSource.initialize();
    console.log("DataSource has been initialized.");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Error during Data Source initialization", err);
    process.exit(1);
  }
}

start();
