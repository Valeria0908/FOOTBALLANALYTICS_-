
import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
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

  @Get('matches/:id')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  getMatchById(@Param('id', ParseUUIDPipe) id: string) {
    return this.footballService.getMatchById(id);
  }

  @Get('teams/:teamId/matches')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  getTeamMatches(
    @Param('teamId', ParseUUIDPipe) teamId: string,
    @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number,
  ) {
    return this.footballService.getTeamMatches(teamId, limit);
  }

  @Get('teams/:firstTeamId/head-to-head/:secondTeamId')
  @Throttle({ default: { limit: 100, ttl: 60000 } })
  getHeadToHead(
    @Param('firstTeamId', ParseUUIDPipe) firstTeamId: string,
    @Param('secondTeamId', ParseUUIDPipe) secondTeamId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.footballService.getHeadToHead(
      firstTeamId,
      secondTeamId,
      limit,
    );
  }
}
