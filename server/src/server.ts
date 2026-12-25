import "dotenv/config";
import "reflect-metadata";
import app from "./app.js";

import AppDataSource from "./config/data-source.js";

const start = async () => {
  try {
    await AppDataSource.initialize();

    const port = Number(process.env.PORT ?? 3000);

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

start();
