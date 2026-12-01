import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('TaskFlow', 'postgres', 'postgres123', {
    host: 'localhost',
    port: 5433,
    dialect: 'postgres',
    logging: false
});

