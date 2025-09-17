import express from 'express'
import cors from 'cors'
import authRouter from './routes/authRoutes.js'
// Create an Express application
const app = express();
app.use(cors());
app.use(express.json());
app.use('/auth', authRouter);
// Define the port number the server will listen on
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
