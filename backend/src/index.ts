import 'dotenv/config';
import app from './app';
import sequelize from './config/database';
import { setupAssociations } from './models/index';

const PORT = process.env.PORT || 3000;

async function start() {
  setupAssociations();
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  app.listen(PORT, () => console.log(`Compass OS backend running on port ${PORT}`));
}

start().catch(console.error);
