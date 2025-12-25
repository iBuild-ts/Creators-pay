import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from './enums/user-role.enum';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  @Get('me')
  @Roles(UserRole.CREATOR, UserRole.CUSTOMER, UserRole.ADMIN)
  getProfile(@Req() req) {
    return req.user;
  }

  @Get('dashboard')
  @Roles(UserRole.CREATOR, UserRole.ADMIN)
  getCreatorDashboard() {
    return { message: 'Welcome to your creator dashboard!' };
  }
}
