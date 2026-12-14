const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Vercel 배포 때 ejs 와 views 폴더가 빠지지 않도록 직접 지정
app.engine('ejs', require('ejs').__express);
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, 'views'))

const connectDB = require('./config/dbConnect');
const methodOverride = require('method-override');

connectDB();

app.use(methodOverride('_method'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// 내 컴퓨터에서는 아래 줄이, Vercel 에서는 public 폴더를 Vercel 이 직접 서빙
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
	res.redirect('/diaries');
});

app.use("/diaries", require("./routes/diaryRoutes"));

// 없는 주소
app.use((req, res) => {
	res.status(404).render('error.ejs', { message: '페이지를 찾을 수 없습니다.' });
});

// 에러 처리 (DB 주소 같은 내부 정보는 화면에 보여주지 않는다)
app.use((err, req, res, next) => {
	let status = res.statusCode >= 400 ? res.statusCode : 500;
	let message = err.message;
	if (err.name === 'CastError') {
		status = 404;
		message = '일기를 찾을 수 없습니다.';
	} else if (status === 500) {
		console.error(err);
		message = '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
	}
	res.status(status).render('error.ejs', { message: message });
});

app.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});

module.exports = app;
