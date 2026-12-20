import { Body, Controller, ForbiddenException, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller()
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('r333g111s')
    @Throttle({ default: { limit: 5, ttl: 60_000 } })
    register(@Body() dto: RegisterDto) {
        // Akun baru dapat mengelola artikel: nonaktifkan registrasi publik di production.
        if (process.env.NODE_ENV === 'production' && process.env.REGISTRATION_ENABLED !== 'true') {
            throw new ForbiddenException('Registrasi tidak tersedia.');
        }
        return this.authService.register(dto);
    }

    @Post('auth/login')
    @HttpCode(HttpStatus.OK)
    @Throttle({ default: { limit: 10, ttl: 60_000 } })
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }
}
