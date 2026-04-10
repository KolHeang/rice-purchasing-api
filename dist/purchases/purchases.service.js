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
exports.PurchasesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const purchase_entity_1 = require("./entities/purchase.entity");
const rice_variety_entity_1 = require("../rice-varieties/entities/rice-variety.entity");
let PurchasesService = class PurchasesService {
    purchasesRepository;
    varietiesRepository;
    constructor(purchasesRepository, varietiesRepository) {
        this.purchasesRepository = purchasesRepository;
        this.varietiesRepository = varietiesRepository;
    }
    async create(createDto, agent) {
        const { grossWeight, tareWeight = 0, moistureContent, impurityLevel, unitPrice, } = createDto;
        const netWeight = grossWeight - tareWeight;
        const MOISTURE_STANDARD = 14.0;
        let moistureDeductionWeight = 0;
        if (moistureContent > MOISTURE_STANDARD) {
            moistureDeductionWeight = ((moistureContent - MOISTURE_STANDARD) / 100) * netWeight;
        }
        const impurityDeductionWeight = (impurityLevel / 100) * netWeight;
        const finalWeight = netWeight - moistureDeductionWeight - impurityDeductionWeight;
        const totalAmount = finalWeight * unitPrice;
        const purchase = this.purchasesRepository.create({
            ...createDto,
            agentId: agent.id,
            netWeight,
            moistureDeductionWeight,
            impurityDeductionWeight,
            finalWeight,
            totalAmount,
            status: purchase_entity_1.PurchaseStatus.COMPLETED,
        });
        return this.purchasesRepository.save(purchase);
    }
    async findAll() {
        return this.purchasesRepository.find({
            relations: ['farmer', 'riceVariety', 'agent'],
            order: { purchaseDate: 'DESC' },
        });
    }
    async findOne(id) {
        const purchase = await this.purchasesRepository.findOne({
            where: { id },
            relations: ['farmer', 'riceVariety', 'agent'],
        });
        if (!purchase) {
            throw new common_1.NotFoundException(`Purchase with ID ${id} not found`);
        }
        return purchase;
    }
    async getReports() {
        const totalWeight = await this.purchasesRepository.sum('finalWeight');
        const totalSpent = await this.purchasesRepository.sum('totalAmount');
        const count = await this.purchasesRepository.count();
        const varietyCount = await this.varietiesRepository.count();
        return {
            totalWeightBought: totalWeight || 0,
            totalSpent: totalSpent || 0,
            transactionCount: count,
            varietyCount: varietyCount || 0,
        };
    }
    async getDailyStats() {
        return this.purchasesRepository
            .createQueryBuilder('purchase')
            .select("DATE_TRUNC('day', purchase.purchaseDate)", 'date')
            .addSelect('SUM(purchase.finalWeight)', 'totalWeight')
            .groupBy("DATE_TRUNC('day', purchase.purchaseDate)")
            .orderBy('date', 'ASC')
            .limit(30)
            .getRawMany();
    }
    async getVarietyStats() {
        return this.purchasesRepository
            .createQueryBuilder('purchase')
            .leftJoin('purchase.riceVariety', 'variety')
            .select('variety.name', 'name')
            .addSelect('SUM(purchase.finalWeight)', 'totalWeight')
            .groupBy('variety.name')
            .getRawMany();
    }
    async update(id, updatePurchaseDto) {
        const purchase = await this.findOne(id);
        Object.assign(purchase, updatePurchaseDto);
        const netWeight = purchase.grossWeight - (purchase.tareWeight || 0);
        const moistureDeduction = purchase.moistureContent > 14
            ? ((purchase.moistureContent - 14) / 100) * netWeight
            : 0;
        const impurityDeduction = (purchase.impurityLevel / 100) * netWeight;
        purchase.finalWeight = netWeight - moistureDeduction - impurityDeduction;
        purchase.totalAmount = purchase.finalWeight * purchase.unitPrice;
        return this.purchasesRepository.save(purchase);
    }
    async remove(id) {
        const purchase = await this.findOne(id);
        return this.purchasesRepository.remove(purchase);
    }
};
exports.PurchasesService = PurchasesService;
exports.PurchasesService = PurchasesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(purchase_entity_1.Purchase)),
    __param(1, (0, typeorm_1.InjectRepository)(rice_variety_entity_1.RiceVariety)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PurchasesService);
//# sourceMappingURL=purchases.service.js.map