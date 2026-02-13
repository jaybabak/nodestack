import { Query, Resolver } from '@nestjs/graphql';
import { AppService } from './app.service';

@Resolver()
export class AppResolver {
  constructor(private readonly appService: AppService) {}

  @Query(() => String, { description: 'Liveness probe for the API' })
  health(): string {
    return this.appService.health();
  }

  @Query(() => String, { description: 'API semantic version' })
  version(): string {
    return this.appService.version();
  }
}
