import { Controller, Post, Get, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ScoresService } from './scores.service';
import { CreateScoreDto } from './dto/create-score.dto';

@Controller()
export class ScoresController {
  constructor(private readonly scoresService: ScoresService) {}

  @Post('scores')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateScoreDto) {
    return this.scoresService.create(dto);
  }

  @Get('leaderboard')
  getLeaderboard() {
    return this.scoresService.getLeaderboard();
  }
}
