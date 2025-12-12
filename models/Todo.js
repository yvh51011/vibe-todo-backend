const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, '할일 제목을 입력해주세요'],
    trim: true,
    maxlength: [200, '할일 제목은 200자 이하여야 합니다']
  },
  description: {
    type: String,
    trim: true,
    default: '',
    maxlength: [1000, '할일 설명은 1000자 이하여야 합니다']
  },
  completed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true, // createdAt, updatedAt 자동 생성
  versionKey: false // __v 필드 제거
});

// 인덱스 설정 (조회 성능 향상)
todoSchema.index({ createdAt: -1 });
todoSchema.index({ completed: 1 });

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;






