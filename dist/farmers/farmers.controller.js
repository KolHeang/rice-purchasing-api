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
exports.FarmersController = void 0;
const common_1 = require("@nestjs/common");
const farmers_service_1 = require("./farmers.service");
const create_farmer_dto_1 = require("./dto/create-farmer.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let FarmersController = class FarmersController {
    farmersService;
    constructor(farmersService) {
        this.farmersService = farmersService;
    }
    create(createFarmerDto) {
        return this.farmersService.create(createFarmerDto);
    }
    findAll() {
        return this.farmersService.findAll();
    }
    findOne(id) {
        return this.farmersService.findOne(id);
    }
    update(id, updateFarmerDto) {
        return this.farmersService.update(id, updateFarmerDto);
    }
    remove(id) {
        return this.farmersService.remove(id);
    }
};
exports.FarmersController = FarmersController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_farmer_dto_1.CreateFarmerDto]),
    __metadata("design:returntype", void 0)
], FarmersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FarmersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FarmersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], FarmersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FarmersController.prototype, "remove", null);
exports.FarmersController = FarmersController = __decorate([
    (0, common_1.Controller)('farmers'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [farmers_service_1.FarmersService])
], FarmersController);
//# sourceMappingURL=farmers.controller.js.map