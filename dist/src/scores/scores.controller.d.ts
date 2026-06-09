import { ScoresService } from './scores.service';
import { CreateScoreDto } from './dto/create-score.dto';
export declare class ScoresController {
    private readonly scoresService;
    constructor(scoresService: ScoresService);
    create(dto: CreateScoreDto): Promise<import("./score.entity").Score>;
    getLeaderboard(): Promise<import("./score.entity").Score[]>;
}
