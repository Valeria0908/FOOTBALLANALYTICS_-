
import { Controller, Get, Query } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { FootballService } from './football.service.js';
import { MatchesQueryDto } from './dto/matches-query.dto.js';

@Controller('football')
export class FootballController {
  constructor(private readonly footballService: FootballService) {}

  @Get('competitions')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  getCompetitions() {
    return this.footballService.getCompetitions();
  }

  @Get('seasons')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  getSeasons(@Query('competitionId') competitionId?: string) {
    return this.footballService.getSeasons(competitionId);
  }

  @Get('matches')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  getMatches(@Query() query: MatchesQueryDto) {
    return this.footballService.getMatches(query);
  }
}
