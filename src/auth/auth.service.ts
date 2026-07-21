import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './strategies/jwt.strategy';

export interface AuthenticatedUser {
  accessToken: string;
  user: Omit<User, 'password'>;
}

@Injectable()
export class AuthService {
  private readonly saltRounds = 10;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<User> {
    const existingUser = await this.usersService.findOneByEmailWithPassword(
      registerDto.email,
    );

    if (existingUser) {
      throw new ConflictException('A user with this email already exists.');
    }

    const password = await bcrypt.hash(registerDto.password, this.saltRounds);

    return this.usersService.createWithHashedPassword({
      ...registerDto,
      password,
    });
  }

  async login(loginDto: LoginDto): Promise<AuthenticatedUser> {
    const user = await this.usersService.findOneByEmailWithPassword(
      loginDto.email,
    );

    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const accessToken = await this.jwtService.signAsync(payload);
    const { password: _password, ...authenticatedUser } = user;

    return { accessToken, user: authenticatedUser };
  }
}