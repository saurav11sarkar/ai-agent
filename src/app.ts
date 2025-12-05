import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import router from "./routes/routes";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/v1", router);

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({
    success: false,
    message: "Router is not defiend",
    path: req.originalUrl,
  });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  const statusCode = req.statusCode || 500;
  res.status(statusCode).json({
    statusCode: statusCode,
    success: false,
    message: err.message || "Internal Server Error",
    error: err || null,
    stack: err.stack || null,
  });
});

export default app;
