import { Controller, Get, Logger } from '@nestjs/common';

@Controller('api')
export class AppController {
  private readonly logger = new Logger(AppController.name);
  
  constructor(
  ) {
    this.logger.log('AppController initialized');
  }

  /**
   * Opens Google and returns its title as a hello message
   * @returns Promise<string>
   */
  @Get()
  public async getHello(): Promise<string> {
    this.logger.log('Starting getHello request...');
    
    try {
      return "hello worlddddddd";
    } catch (error) {
      this.logger.error(`Error in getHello: ${error.message}`);
      this.logger.error(error.stack);
      throw error;
    }
  }

}
