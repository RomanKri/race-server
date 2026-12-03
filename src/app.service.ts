import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return '33333333';
  }

  getRaceStatus(): object {
    return {
      "name": "Beachside Racetrack",
      "status": "ready",
      "message": "Racetrack server is running"
    }
  }
}

