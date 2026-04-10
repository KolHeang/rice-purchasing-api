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
exports.RiceVarietiesController = void 0;
const common_1 = require("@nestjs/common");
const rice_varieties_service_1 = require("./rice-varieties.service");
const create_rice_variety_dto_1 = require("./dto/create-rice-variety.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let RiceVarietiesController = class RiceVarietiesController {
    riceVarietiesService;
    constructor(riceVarietiesService) {
        this.riceVarietiesService = riceVarietiesService;
    }
    create(createRiceVarietyDto) {
        return this.riceVarietiesService.create(createRiceVarietyDto);
    }
    findAll() {
        return this.riceVarietiesService.findAll();
    }
    findOne(id) {
        return this.riceVarietiesService.findOne(id);
    }
    update(id, updateDto) {
        return this.riceVarietiesService.update(id, updateDto);
    }
    remove(id) {
        return this.riceVarietiesService.remove(id);
    }
};
exports.RiceVarietiesController = RiceVarietiesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_rice_variety_dto_1.CreateRiceVarietyDto]),
    __metadata("design:returntype", void 0)
], RiceVarietiesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RiceVarietiesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RiceVarietiesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], RiceVarietiesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RiceVarietiesController.prototype, "remove", null);
exports.RiceVarietiesController = RiceVarietiesController = __decorate([
    (0, common_1.Controller)('rice-varieties'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [rice_varieties_service_1.RiceVarietiesService])
], RiceVarietiesController);
//# sourceMappingURL=rice-varieties.controller.js.map