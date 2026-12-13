import { IsString, MaxLength, MinLength } from 'class-validator';

export class SuggestArticleDto {
    @IsString()
    @MinLength(10)
    @MaxLength(1500)
    brief: string;
}
