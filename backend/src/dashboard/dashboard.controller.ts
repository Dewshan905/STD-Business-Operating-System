import { Controller, Get, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { CurrentUser } from "../auth/current-user.decorator";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RequirePermissions } from "../auth/permissions.decorator";
import { PermissionsGuard } from "../auth/permissions.guard";
import { DashboardService } from "./dashboard.service";

@ApiTags("Dashboards")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller("dashboards")
export class DashboardController {
  constructor(private readonly dashboard: DashboardService) {}

  @Get("owner")
  @RequirePermissions("dashboard.view")
  owner(@CurrentUser() user: CurrentUser) {
    return this.dashboard.owner(user);
  }
}
