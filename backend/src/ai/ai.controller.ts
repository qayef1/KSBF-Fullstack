import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AiService } from './ai.service';
import { SuggestArticleDto } from './dto/suggest-article.dto';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
    constructor(private readonly aiService: AiService) {}

    @Post('draft-article')
    @Throttle({ default: { limit: 5, ttl: 60_000 } })
    draftArticle(@Body() dto: SuggestArticleDto) {
        return this.aiService.draftArticle(dto);
    }
}
