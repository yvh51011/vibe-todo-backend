# Todo Backend API Server

Express.js와 MongoDB를 사용한 Todo 애플리케이션 백엔드 API 서버입니다.

## 기능

- 할일 목록 조회 (GET)
- 할일 생성 (POST)
- 할일 수정 (PUT)
- 할일 삭제 (DELETE)

## 기술 스택

- Node.js
- Express.js
- MongoDB (Mongoose)
- CORS

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 추가하세요:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 3. 서버 실행

```bash
# 개발 모드 (nodemon)
npm run dev

# 프로덕션 모드
npm start
```

서버는 기본적으로 `http://localhost:5000`에서 실행됩니다.

## API 엔드포인트

### 할일 목록 조회
```
GET /api/todos
```

### 할일 생성
```
POST /api/todos
Body: { "title": "할일 제목", "description": "설명" }
```

### 할일 수정
```
PUT /api/todos/:id
Body: { "title": "수정된 제목", "description": "수정된 설명" }
```

### 할일 삭제
```
DELETE /api/todos/:id
```

## 라이선스

ISC
