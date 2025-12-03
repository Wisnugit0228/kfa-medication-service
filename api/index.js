import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import router from "./routes/router.js";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({ origin: '*' }));
app.use(cookieParser());

app.use(router);

// export default (NO app.listen())
export default app;
