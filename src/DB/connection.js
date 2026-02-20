import { Sequelize } from 'sequelize';
import mysql2 from 'mysql2';

const sequelize = new Sequelize('ass7_DB', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  dialectModule: mysql2,
  port: 3306, 
})

export const connectDB = async () => {
  try {
    await sequelize.authenticate(); 
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};




export default sequelize;