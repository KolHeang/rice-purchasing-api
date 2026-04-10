import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { UserRole } from './users/entities/user.entity';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  const admin = await usersService.findOne('admin');
  if (!admin) {
    await usersService.create({
      username: 'admin',
      password: 'password123',
      fullName: 'System Administrator',
      role: UserRole.ADMIN,
    });
    console.log('Admin user created: admin / password123');
  } else {
    console.log('Admin user already exists');
  }

  await app.close();
}

bootstrap();
