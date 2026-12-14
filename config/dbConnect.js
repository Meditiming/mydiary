const mongoose = require('mongoose');
require('dotenv').config();

// DB 주소는 소스코드에 쓰지 않고 환경변수(DB_CONNECT)에서만 읽는다.
// 내 컴퓨터: .env 파일 / Vercel: Environment Variables 설정
const connectDB = async () => {
	try {
		const connection = await mongoose.connect(process.env.DB_CONNECT);
		console.log(`MongoDB connected: ${connection.connection.host}`);
	} catch (error) {
		console.error(`Error: ${error.message}`);
		process.exit(1);
	}
};

module.exports = connectDB;
