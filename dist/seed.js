"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const users_service_1 = require("./users/users.service");
const user_entity_1 = require("./users/entities/user.entity");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const usersService = app.get(users_service_1.UsersService);
    const admin = await usersService.findOne('admin');
    if (!admin) {
        await usersService.create({
            username: 'admin',
            password: 'password123',
            fullName: 'System Administrator',
            role: user_entity_1.UserRole.ADMIN,
        });
        console.log('Admin user created: admin / password123');
    }
    else {
        console.log('Admin user already exists');
    }
    await app.close();
}
bootstrap();
//# sourceMappingURL=seed.js.map