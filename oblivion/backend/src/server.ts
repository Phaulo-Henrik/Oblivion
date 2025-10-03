import express from 'express';
import connectDB from './db';
import Transcription from './models/transcription';

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.get('/', (req, res) => {
  res.send('API Oblivion funcionando!');
});

app.listen(PORT, () => {
  console.log(`Server Oblivion running on http://localhost:${PORT}`);
});