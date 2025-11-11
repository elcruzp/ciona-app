import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { LinesModule } from './lines/lines.module';
import { StopsModule } from './stops/stops.module';
import { RoutesModule } from './routes/routes.module';
import { SchedulesModule } from './schedules/schedules.module';
import { FaresModule } from './fares/fares.module';
import { SearchModule } from './search/search.module';

@Module({
  imports: [UsersModule, AuthModule, LinesModule, StopsModule, RoutesModule, SchedulesModule, FaresModule, SearchModule],
})
export class AppModule {}
