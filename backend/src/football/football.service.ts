
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class FootballService {
  constructor(private readonly prisma: PrismaService) {}

  async getCompetitions() {
    return this.prisma.competition.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: {
            seasons: true,
            matches: true,
          },
        },
      },
    });
  }

  async getSeasons(competitionId?: string) {
    return this.prisma.season.findMany({
      where: competitionId ? { competitionId } : {},
      orderBy: { startYear: 'desc' },
      include: {
        competition: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
    });
  }

  async getMatches(query: {
    competitionId?: string;
    seasonId?: string;
    from?: string;
    to?: string;
    status?: 'SCHEDULED' | 'FINISHED' | 'POSTPONED';
    page?: number;
    limit?: number;
    sortOrder?: 'asc' | 'desc';
  }) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const where = {
      ...(query.competitionId && {
        competitionId: query.competitionId,
      }),
      ...(query.seasonId && {
        seasonId: query.seasonId,
      }),
      ...(query.status && {
        status: query.status,
      }),
      ...(query.from || query.to
        ? {
            matchDate: {
              ...(query.from && { gte: new Date(query.from) }),
              ...(query.to && { lte: new Date(query.to) }),
            },
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.match.findMany({
        where,
        orderBy: {
          matchDate: query.sortOrder ?? 'asc',
        },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          competition: true,
          season: true,
          homeTeam: true,
          awayTeam: true,
        },
      }),
      this.prisma.match.count({ where }),
    ]);

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getMatchById(id: string) {
    const match = await this.prisma.match.findUnique({
      where: { id },
      include: {
        competition: true,
        season: true,
        homeTeam: true,
        awayTeam: true,
      },
    });

    if (!match) {
      throw new NotFoundException('Match not found');
    }

    return match;
  }

  async getTeamMatches(teamId: string, limit = 5) {
    return this.prisma.match.findMany({
      where: {
        OR: [{ homeTeamId: teamId }, { awayTeamId: teamId }],
        status: 'FINISHED',
        homeScore: { not: null },
        awayScore: { not: null },
      },
      orderBy: {
        matchDate: 'desc',
      },
      take: Math.min(Math.max(limit, 1), 10),
      include: {
        competition: true,
        season: true,
        homeTeam: true,
        awayTeam: true,
      },
    });
  }

  async getHeadToHead(
    firstTeamId: string,
    secondTeamId: string,
    limit = 10,
  ) {
    return this.prisma.match.findMany({
      where: {
        OR: [
          {
            homeTeamId: firstTeamId,
            awayTeamId: secondTeamId,
          },
          {
            homeTeamId: secondTeamId,
            awayTeamId: firstTeamId,
          },
        ],
        status: 'FINISHED',
        homeScore: { not: null },
        awayScore: { not: null },
      },
      orderBy: {
        matchDate: 'desc',
      },
      take: Math.min(Math.max(limit, 1), 10),
      include: {
        competition: true,
        season: true,
        homeTeam: true,
        awayTeam: true,
      },
    });
  }

}
