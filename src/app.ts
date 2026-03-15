import cors from "cors";
import helmet from "helmet";
import express from "express";

import routes from "./routes";

export default class App {
  private readonly app: express.Application;

  constructor() {
    this.app = express();
    this.config();
  }

  private async config() {
    this.app.use(
      cors({
        origin: process.env.CORS_ORIGIN || "*",
      }),
    );
    this.app.use(helmet());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    this.app.use(routes);
  }

  public start() {
    const port = process.env.PORT || 3000;

    this.app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  }
}
