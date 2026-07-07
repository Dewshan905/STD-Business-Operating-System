import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { CurrentUser } from "../auth/current-user.decorator";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { PermissionsGuard } from "../auth/permissions.guard";
import { RequirePermissions } from "../auth/permissions.decorator";
import { ErpService } from "./erp.service";

@ApiTags("ERP Modules")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller("erp")
export class ErpController {
  constructor(private readonly erp: ErpService) {}

  @Get("modules")
  @RequirePermissions("dashboard.view", "pos.use", "inventory.read", "purchasing.read", "employees.read", "finance.read", "rental.read", "agriculture.read", "reports.full", "reports.limited", "reports.ownShift", "admin.read", "settings.read")
  modules(@CurrentUser() user: CurrentUser) {
    return this.erp.modules(user);
  }

  @Get(":module")
  list(@Param("module") module: string, @Query() query: { take?: string; skip?: string; search?: string }, @CurrentUser() user: CurrentUser) {
    return this.erp.list(module, query, user);
  }

  @Get(":module/export/:format")
  export(@Param("module") module: string, @Param("format") format: string, @CurrentUser() user: CurrentUser) {
    return this.erp.export(module, format, user);
  }

  @Get(":module/:id")
  get(@Param("module") module: string, @Param("id") id: string, @CurrentUser() user: CurrentUser) {
    return this.erp.get(module, id, user);
  }

  @Post(":module")
  create(@Param("module") module: string, @Body() body: Record<string, unknown>, @CurrentUser() user: CurrentUser) {
    return this.erp.create(module, body, user);
  }

  @Patch(":module/:id")
  update(@Param("module") module: string, @Param("id") id: string, @Body() body: Record<string, unknown>, @CurrentUser() user: CurrentUser) {
    return this.erp.update(module, id, body, user);
  }

  @Delete(":module/:id")
  remove(@Param("module") module: string, @Param("id") id: string, @CurrentUser() user: CurrentUser) {
    return this.erp.remove(module, id, user);
  }

  @Post(":module/:id/reverse")
  reverse(@Param("module") module: string, @Param("id") id: string, @Body("reason") reason: string, @CurrentUser() user: CurrentUser) {
    return this.erp.reverse(module, id, reason, user);
  }
}
