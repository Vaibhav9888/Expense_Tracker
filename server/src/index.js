import dotenv from 'dotenv';
import app from './app.js';
import { initializeDatabase } from './db.js';

dotenv.config();

const port = Number(process.env.PORT) || 4000;

initializeDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize database connection.', error);
    process.exit(1);
  });
