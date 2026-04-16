require("dotenv").config();

const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(
  (process.env.DNS_SERVERS ? process.env.DNS_SERVERS.split(",") : ["8.8.8.8", "8.8.4.4"]).map((s) =>
    s.trim()
  )
);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const todosRouter = require("./routers/todos");

const PORT = Number.parseInt(process.env.PORT, 10) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/todo";
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN;

const app = express();
const corsOptions = {
  origin(origin, callback) {
    // Allow same-origin / server-to-server / curl requests (no Origin header)
    if (!origin) return callback(null, true);

    // If user configured a single allowed frontend origin, enforce it
    if (FRONTEND_ORIGIN) return callback(null, origin === FRONTEND_ORIGIN);

    // Default dev allow-list: common local dev ports
    const allowed = new Set([
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ]);
    return callback(null, allowed.has(origin));
  },
  credentials: true,
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
// Express 최신 버전에서 "*" 패턴이 깨질 수 있어 정규식으로 전체 OPTIONS 처리
app.options(/.*/, cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "서버가 정상 동작 중입니다." });
});

app.use("/todos", todosRouter);

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn(
        "MONGODB_URI가 설정되지 않아 로컬 MongoDB 기본값으로 연결합니다. (.env 확인)"
      );
    } else {
      console.log("MONGODB_URI 환경변수로 MongoDB에 연결합니다.");
    }

    await mongoose.connect(MONGODB_URI);
    console.log("연결 성공");

    app.listen(PORT, () => {
      console.log(`서버 실행 중 (port): ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB 연결 실패:", error.message);
    process.exit(1);
  }
}

startServer();
