import express from 'express';
import bodyParser from 'body-parser';
import userRoutes from './routes/user.route';

const app = express();
app.use(bodyParser.json());

// API Routes
app.use('/api', userRoutes);

// Global error handler (optional improvement)
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});