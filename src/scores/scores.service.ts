import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Score } from './score.entity';
import { CreateScoreDto } from './dto/create-score.dto';

const CACHE_KEY = 'top_10_scores';

@Injectable()
export class ScoresService {
  constructor(
    @InjectRepository(Score)
    private readonly scoresRepository: Repository<Score>,

    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache,
  ) {}

  async create(dto: CreateScoreDto): Promise<Score> {
    const saved = await this.scoresRepository.save(dto);

    // Cache invalidation: check if this score qualifies for top 10
    const tenthPlace = await this.scoresRepository
      .createQueryBuilder('score')
      .orderBy('score.score', 'DESC')
      .skip(9)
      .take(1)
      .getOne();

    const isTopTen = !tenthPlace || saved.score >= tenthPlace.score;
    if (isTopTen) {
      await this.cacheManager.del(CACHE_KEY);
    }

    return saved;
  }

  async getLeaderboard(): Promise<Score[]> {
    // Cache-Aside: check cache first
    const cached = await this.cacheManager.get<Score[]>(CACHE_KEY);
    if (cached) {
      return cached;
    }

    // Cache miss: fetch from database
    const scores = await this.scoresRepository.find({
      order: { score: 'DESC' },
      take: 10,
    });

    // Populate cache (TTL set globally to 10s)
    await this.cacheManager.set(CACHE_KEY, scores);

    return scores;
  }
}
