import {
  Controller,
  Post,
  Get,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { AccessTokenGuard } from '../auth/guards/access-token.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ImportService } from './import.service.js';

@Controller('admin/import')
@UseGuards(AccessTokenGuard, RolesGuard)
@Roles('ADMIN')
export class ImportController {
  constructor(private readonly importService: ImportService) {}

  @Post('france-ligue-2')
  importFranceLigue2() {
    return this.importService.importFranceLigue2();
  }

  @Get('jobs')
  getImportJobs() {
    return this.importService.getImportJobs();
  }

  @Get('jobs/:id')
  getImportJobById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.importService.getImportJobById(id);
  }
}