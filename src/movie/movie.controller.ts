import { Controller, Get, Query } from '@nestjs/common';
import { title } from 'process';

@Controller({
  path: 'movies',
})
export class MovieController {
  @Get()
  findAll(@Query('genre') genre: string) {
    return genre
      ? `My favoritr genre is ${genre}`
      : [
          {
            title: 'Fight Club',
          },
          {
            title: 'Harry Potter',
          },
        ];
  }
}
