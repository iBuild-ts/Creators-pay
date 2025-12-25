import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { User } from '../src/users/entities/user.entity';
import { UserRole } from '../src/users/enums/user-role.enum';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'creatorpay',
  entities: [User],
  synchronize: false,
  logging: true,
});

async function seed() {
  console.log('Starting database seeding...');
  
  try {
    await AppDataSource.initialize();
    console.log('Database connection established');

    const userRepository = AppDataSource.getRepository(User);
    
    // Check if admin already exists
    const adminExists = await userRepository.findOne({ 
      where: { email: 'admin@creatorpay.com' } 
    });

    if (adminExists) {
      console.log('Admin user already exists');
      return;
    }

    // Create admin user
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = userRepository.create({
      email: 'admin@creatorpay.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
      isEmailVerified: true,
    });

    await userRepository.save(adminUser);
    console.log('Admin user created successfully');
    console.log('Email: admin@creatorpay.com');
    console.log('Password: admin123');
    
  } catch (error) {
    console.error('Error during database seeding:', error);
  } finally {
    await AppDataSource.destroy();
    console.log('Database connection closed');
  }
}

seed();
