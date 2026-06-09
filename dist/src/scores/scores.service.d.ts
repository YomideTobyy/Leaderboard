import { Repository } from 'typeorm';
import type { Cache } from 'cache-manager';
import { Score } from './score.entity';
import { CreateScoreDto } from './dto/create-score.dto';
export declare class ScoresService {
    private readonly scoresRepository;
    private readonly cacheManager;
    constructor(scoresRepository: Repository<Score>, cacheManager: Cache);
    create(dto: CreateScoreDto): Promise<Score>;
    getLeaderboard(): Promise<Score[]>;
}
