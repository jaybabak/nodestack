import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  health(): string {
    return 'ok';
  }

  version(): string {
    return process.env.APP_VERSION || '0.0.1';
  }
}
