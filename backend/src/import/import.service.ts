
import {
  Injectable,
  Logger,
  InternalServerErrorException,
} from '@nestjs/common';
import { createHash } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';

const SOURCE_URL =
  'https://raw.githubusercontent.com/openfootball/europe/master/france/2025-26_fr2.txt';

const COMPETITION_CODE = 'FR-L2';
const SEASON_NAME = '2025/26';

interface ParsedMatch {
  date: Date;
  kickoffAt: Date | null;
  roundNumber: number;
  homeTeam: string;
  awayTeam: string;
  homeScore: number | null;
  awayScore: number | null;
  status: 'SCHEDULED' | 'FINISHED' | 'POSTPONED';
  sourceId: string;
  record: string;
}

@Injectable()
export class ImportService {
  private readonly logger = new Logger(ImportService.name);

  constructor(private readonly prisma: PrismaService) {}

  async importFranceLigue2() {
    const source = await this.prisma.dataSource.upsert({
      where: { id: '00000000-0000-4000-8000-000000000001' },
      update: {},
      create: {
        id: '00000000-0000-4000-8000-000000000001',
        name: 'openfootball/europe',
        url: SOURCE_URL,
        license: 'CC0-1.0',
        format: 'Football.TXT',
      },
    });

    const job = await this.prisma.importJob.create({
      data: {
        dataSourceId: source.id,
        status: 'RUNNING',
        startedAt: new Date(),
      },
    });

    let processed = 0;
    let created = 0;
    let updated = 0;
    let skipped = 0;

    try {
      const response = await fetch(SOURCE_URL);

      if (!response.ok) {
        throw new Error(`Source returned HTTP ${response.status}`);
      }

      const content = await response.text();
      const matches = this.parseFile(content);

      const competition = await this.prisma.competition.upsert({
        where: { code: COMPETITION_CODE },
        update: {
          name: 'French Ligue 2',
          country: 'France',
        },
        create: {
          code: COMPETITION_CODE,
          name: 'French Ligue 2',
          country: 'France',
        },
      });

      const season = await this.prisma.season.upsert({
        where: {
          competitionId_name: {
            competitionId: competition.id,
            name: SEASON_NAME,
          },
        },
        update: {
          startYear: 2025,
          endYear: 2026,
        },
        create: {
          competitionId: competition.id,
          name: SEASON_NAME,
          startYear: 2025,
          endYear: 2026,
        },
      });

      for (const match of matches) {
        processed++;

        try {
          const homeTeam = await this.upsertTeam(match.homeTeam);
          const awayTeam = await this.upsertTeam(match.awayTeam);

          const existing = await this.prisma.match.findUnique({
            where: {
              dataSourceId_sourceId: {
                dataSourceId: source.id,
                sourceId: match.sourceId,
              },
            },
          });

          await this.prisma.match.upsert({
            where: {
              dataSourceId_sourceId: {
                dataSourceId: source.id,
                sourceId: match.sourceId,
              },
            },
            update: {
              competitionId: competition.id,
              seasonId: season.id,
              homeTeamId: homeTeam.id,
              awayTeamId: awayTeam.id,
              matchDate: match.date,
              kickoffAt: match.kickoffAt,
              roundNumber: match.roundNumber,
              status: match.status,
              homeScore: match.homeScore,
              awayScore: match.awayScore,
            },
            create: {
              competitionId: competition.id,
              seasonId: season.id,
              homeTeamId: homeTeam.id,
              awayTeamId: awayTeam.id,
              dataSourceId: source.id,
              sourceId: match.sourceId,
              matchDate: match.date,
              kickoffAt: match.kickoffAt,
              roundNumber: match.roundNumber,
              status: match.status,
              homeScore: match.homeScore,
              awayScore: match.awayScore,
            },
          });

          if (existing) {
            updated++;
          } else {
            created++;
          }
        } catch (error) {
          skipped++;

          await this.prisma.importError.create({
            data: {
              jobId: job.id,
              record: match.record,
              problem:
                error instanceof Error
                  ? error.message
                  : 'Unknown import error',
            },
          });
        }
      }

      const finalStatus =
        skipped > 0 ? 'COMPLETED_WITH_ERRORS' : 'COMPLETED';

      await this.prisma.importJob.update({
        where: { id: job.id },
        data: {
          status: finalStatus,
          processed,
          created,
          updated,
          skipped,
          finishedAt: new Date(),
        },
      });

      return {
        jobId: job.id,
        status: finalStatus,
        processed,
        created,
        updated,
        skipped,
      };
    } catch (error) {
      await this.prisma.importJob.update({
        where: { id: job.id },
        data: {
          status: 'FAILED',
          processed,
          created,
          updated,
          skipped,
          finishedAt: new Date(),
        },
      });

      this.logger.error(error);
      throw new InternalServerErrorException(
        'Football data import failed',
      );
    }
  }

  private async upsertTeam(name: string) {
    const slug = this.createSlug(name);

    return this.prisma.team.upsert({
      where: { slug },
      update: { name },
      create: {
        name,
        slug,
        country: 'France',
      },
    });
  }

  private createSlug(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private parseFile(content: string): ParsedMatch[] {
    const lines = content.replace(/^\uFEFF/, '').split(/\r?\n/);

    const matches: ParsedMatch[] = [];

    let currentDate: Date | null = null;
    let currentYear = 2025;
    let roundNumber = 0;

    for (const rawLine of lines) {
      const line = rawLine.trimEnd();

      const roundMatch = line.match(/^\s*▪\s*(\d+)\.\s*Round/i);

      if (roundMatch) {
        roundNumber = Number(roundMatch[1]);
        continue;
      }

      const dateMatch = line.match(
        /^\s{2,}(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+([A-Z][a-z]{2})\s+(\d{1,2})(?:\s+(\d{4}))?\s*$/,
      );

      if (dateMatch) {
        if (dateMatch[4]) {
          currentYear = Number(dateMatch[4]);
        }

        const months: Record<string, number> = {
          Jan: 0, Feb: 1, Mar: 2, Apr: 3,
          May: 4, Jun: 5, Jul: 6, Aug: 7,
          Sep: 8, Oct: 9, Nov: 10, Dec: 11,
        };

        currentDate = new Date(
          Date.UTC(
            currentYear,
            months[dateMatch[2]],
            Number(dateMatch[3]),
          ),
        );

        continue;
      }

      const normalizedLine = line.replace(/^\s+\d{1,2}:\d{2}\s+/, '  ');
const matchLine = normalizedLine.match(
  /^\s+(.+?)\s+v\s+(.+?)(?:\s+(\d+)-(\d+))?(?:\s+\[([^\]]+)\])?(?:\s+\([^)]*\))?\s*$/,
);

      if (!matchLine || !currentDate) {
        continue;
      }

      const homeTeam = matchLine[1].trim();
      const awayTeam = matchLine[2].trim();
      const homeScore = matchLine[3] ? Number(matchLine[3]) : null;
      const awayScore = matchLine[4] ? Number(matchLine[4]) : null;
      const postponed = matchLine[5]?.toLowerCase() === 'postponed';

      const timeMatch = line.match(
        /^\s+\d{1,2}:\d{2}\s+/,
      );

      let kickoffAt: Date | null = null;

      if (timeMatch) {
        const time = line.match(/^\s+(\d{1,2}):(\d{2})\s+/);

        if (time) {
          kickoffAt = new Date(currentDate);
          kickoffAt.setUTCHours(
            Number(time[1]),
            Number(time[2]),
            0,
            0,
          );
        }
      }

      const sourceId = createHash('sha256')
        .update(
          `${currentDate.toISOString()}|${homeTeam}|${awayTeam}`,
        )
        .digest('hex');

      matches.push({
        date: new Date(currentDate),
        kickoffAt,
        roundNumber,
        homeTeam,
        awayTeam,
        homeScore,
        awayScore,
        status: postponed
          ? 'POSTPONED'
          : homeScore !== null && awayScore !== null
            ? 'FINISHED'
            : 'SCHEDULED',
        sourceId,
        record: line.trim(),
      });
    }

    if (matches.length === 0) {
      throw new Error('No matches found in source file');
    }

    return matches;
  }


  async getImportJobs() {
    return this.prisma.importJob.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        dataSource: true,
        _count: {
          select: {
            errors: true,
          },
        },
      },
    });
  }

  async getImportJobById(id: string) {
    const job = await this.prisma.importJob.findUnique({
      where: { id },
      include: {
        dataSource: true,
        errors: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });

    if (!job) {
      throw new (await import('@nestjs/common')).NotFoundException(
        'Import job not found',
      );
    }

    return job;
  }


}
