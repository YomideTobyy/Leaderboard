"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScoresService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cache_manager_1 = require("@nestjs/cache-manager");
const score_entity_1 = require("./score.entity");
const CACHE_KEY = 'top_10_scores';
let ScoresService = class ScoresService {
    scoresRepository;
    cacheManager;
    constructor(scoresRepository, cacheManager) {
        this.scoresRepository = scoresRepository;
        this.cacheManager = cacheManager;
    }
    async create(dto) {
        const saved = await this.scoresRepository.save(dto);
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
    async getLeaderboard() {
        const cached = await this.cacheManager.get(CACHE_KEY);
        if (cached) {
            return cached;
        }
        const scores = await this.scoresRepository.find({
            order: { score: 'DESC' },
            take: 10,
        });
        await this.cacheManager.set(CACHE_KEY, scores);
        return scores;
    }
};
exports.ScoresService = ScoresService;
exports.ScoresService = ScoresService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(score_entity_1.Score)),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [typeorm_2.Repository, Object])
], ScoresService);
//# sourceMappingURL=scores.service.js.map