"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeOrmConfig = void 0;
const typeOrmConfig = (config) => ({
    type: 'postgres',
    host: config.get('DATABASE_HOST', 'localhost'),
    port: config.get('DATABASE_PORT', 5432),
    username: config.get('DATABASE_USERNAME', 'postgres'),
    password: config.get('DATABASE_PASSWORD', 'postgres'),
    database: config.get('DATABASE_NAME', 'postgres'),
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    migrations: [__dirname + '/../**/*.migration{.ts,.js}'],
    synchronize: true,
    logging: true,
});
exports.typeOrmConfig = typeOrmConfig;
//# sourceMappingURL=database.config.js.map