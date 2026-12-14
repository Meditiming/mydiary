const asyncHandler = require('express-async-handler');
const Diary = require('../models/diaryModel');

// 일기 리스트
const getAllDiaries = asyncHandler(async (req, res) => {
	const diaries = await Diary.find().sort({ date: -1, createdAt: -1 });
	res.render('index.ejs', { diaries: diaries });
});

// 일기 쓰기 화면
const addDiaryForm = (req, res) => {
	const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10); // 한국 시간 기준 오늘
	res.render('add.ejs', { today: today });
};

// 일기 쓰기
const createDiary = asyncHandler(async (req, res) => {
	const { title, date, content } = req.body;
	if(!title || !date || !content) {
		res.status(400);
		throw new Error('제목, 날짜, 내용을 모두 입력해 주세요.');
	}
	await Diary.create({
		title,
		date,
		content
	});
	res.redirect('/diaries');
});

// 일기 한 편 보기
const getDiary = asyncHandler(async (req, res) => {
	const diary = await Diary.findById(req.params.id);
	if(!diary) {
		res.status(404);
		throw new Error('일기를 찾을 수 없습니다.');
	}
	res.render('show.ejs', { diary: diary });
});

// 일기 수정 화면
const editDiaryForm = asyncHandler(async (req, res) => {
	const diary = await Diary.findById(req.params.id);
	if(!diary) {
		res.status(404);
		throw new Error('일기를 찾을 수 없습니다.');
	}
	res.render('edit.ejs', { diary: diary });
});

// 일기 수정하기
const updateDiary = asyncHandler(async (req, res) => {
	const { title, date, content } = req.body;
	if(!title || !date || !content) {
		res.status(400);
		throw new Error('제목, 날짜, 내용을 모두 입력해 주세요.');
	}
	const diary = await Diary.findById(req.params.id);
	if(!diary) {
		res.status(404);
		throw new Error('일기를 찾을 수 없습니다.');
	}
	await Diary.findByIdAndUpdate(req.params.id, { title, date, content }, { new: true });
	res.redirect('/diaries/' + req.params.id);
});

// 일기 삭제하기
const deleteDiary = asyncHandler(async (req, res) => {
	const diary = await Diary.findById(req.params.id);
	if(!diary) {
		res.status(404);
		throw new Error('일기를 찾을 수 없습니다.');
	}
	await Diary.findByIdAndDelete(req.params.id);
	res.redirect('/diaries');
});

module.exports = {
	getAllDiaries,
	createDiary,
	getDiary,
	updateDiary,
	deleteDiary,
	addDiaryForm,
	editDiaryForm
};
