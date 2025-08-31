import dotenv from "dotenv";
import express from "express";
import type { Response, Request } from "express";
import morgan from "morgan";
import cors from "cors";
import bodyParser from "body-parser";
import logger from "./logger";
import errorHandler from "./middleware/errorhandler.middleware";

import contact_route from "./routes/contact.route";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://adesanya-mofeoluwa-folajimi.vercel.app",
    ],
    credentials: true,
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan("dev"));

// middleware
app.use(errorHandler);
app.use("/api/contact", contact_route);

const PORT = process.env.PORT || 3001;

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Welcome to Fola's Portfolio Server!" });
});

const start_server = async () => {
  app.listen(PORT, () => {
    logger.info(`Server Started on port ${PORT}`);
  });
};

start_server();
