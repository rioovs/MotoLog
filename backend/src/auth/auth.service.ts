import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(details: { email: string; name: string; googleId: string; password?: string }) {
    const user = await this.usersService.findByGoogleId(details.googleId);
    if (user) return user;
    
    // Create new user if not found
    const newUser = await this.usersService.create({
      email: details.email,
      name: details.name,
      googleId: details.googleId,
      password: details.password,
    });
    return newUser;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
