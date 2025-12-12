const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Routers
const todosRouter = require('./routers/todos');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// CORS 설정
app.use(cors({
  origin: '*', // 모든 origin 허용 (프로덕션에서는 특정 origin 지정 권장)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false
}));

// Referrer Policy 설정
app.use((req, res, next) => {
  res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade');
  next();
});

// OPTIONS 요청 처리 (CORS preflight)
app.options('*', cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB 연결
const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todo';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('연결 성공');
  })
  .catch((error) => {
    console.error('MongoDB 연결 실패:', error);
  });

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Todo Backend API Server',
    status: 'running',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 디버깅: 모든 요청 로깅 (라우터 등록 전)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// API Routes
app.use('/api/todos', todosRouter);

// 404 핸들러 - 모든 라우트가 매칭되지 않을 때
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: '요청한 리소스를 찾을 수 없습니다',
    path: req.originalUrl
  });
});

// 에러 핸들링 미들웨어
app.use((err, req, res, next) => {
  console.error('서버 에러:', err);
  
  res.status(err.status || 500).json({
    success: false,
    message: err.message || '서버 오류가 발생했습니다',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

