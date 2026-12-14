const express = require('express');
const router = express.Router();
const {getAllDiaries, getDiary, createDiary, updateDiary, deleteDiary, addDiaryForm, editDiaryForm} = require('../controllers/diaryController');


router.route('/')
.get(getAllDiaries)
.post(createDiary)

router.route('/add')
.get(addDiaryForm)
.post(createDiary)

router.route('/:id')
.get(getDiary)
.put(updateDiary)
.delete(deleteDiary);

router.route('/:id/edit')
.get(editDiaryForm)


module.exports = router;
