const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// 할일 목록 조회 라우터
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 }); // 최신순 정렬

    res.status(200).json({
      success: true,
      message: '할일 목록을 조회했습니다',
      count: todos.length,
      data: todos
    });
  } catch (error) {
    console.error('할일 목록 조회 오류:', error);
    
    res.status(500).json({
      success: false,
      message: '서버 오류가 발생했습니다'
    });
  }
});

// 할일 생성 라우터
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;

    // title 필수 검증
    if (!title || title.trim() === '') {
      return res.status(400).json({ 
        success: false,
        message: '할일 제목을 입력해주세요' 
      });
    }

    // 할일 생성
    const todo = new Todo({
      title: title.trim(),
      description: description ? description.trim() : ''
    });

    const savedTodo = await todo.save();

    res.status(201).json({
      success: true,
      message: '할일이 생성되었습니다',
      data: savedTodo
    });
  } catch (error) {
    console.error('할일 생성 오류:', error);
    
    // Mongoose 검증 오류 처리
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map(err => err.message).join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: '서버 오류가 발생했습니다'
    });
  }
});

// 할일 수정 라우터
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // ID 유효성 검증
    if (!id || !require('mongoose').Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: '유효하지 않은 할일 ID입니다'
      });
    }

    // title 필수 검증
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: '할일 제목을 입력해주세요'
      });
    }

    // 할일 찾기 및 수정
    const todo = await Todo.findByIdAndUpdate(
      id,
      {
        title: title.trim(),
        description: description ? description.trim() : '',
        updatedAt: Date.now()
      },
      { new: true, runValidators: true } // 수정된 문서 반환 및 검증 실행
    );

    // 할일이 존재하지 않는 경우
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다'
      });
    }

    res.status(200).json({
      success: true,
      message: '할일이 수정되었습니다',
      data: todo
    });
  } catch (error) {
    console.error('할일 수정 오류:', error);

    // Mongoose 검증 오류 처리
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map(err => err.message).join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: '서버 오류가 발생했습니다'
    });
  }
});

// 할일 삭제 라우터
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // ID 유효성 검증
    if (!id || !require('mongoose').Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: '유효하지 않은 할일 ID입니다'
      });
    }

    // 할일 찾기 및 삭제
    const todo = await Todo.findByIdAndDelete(id);

    // 할일이 존재하지 않는 경우
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다'
      });
    }

    res.status(200).json({
      success: true,
      message: '할일이 삭제되었습니다',
      data: todo
    });
  } catch (error) {
    console.error('할일 삭제 오류:', error);

    res.status(500).json({
      success: false,
      message: '서버 오류가 발생했습니다'
    });
  }
});

module.exports = router;

