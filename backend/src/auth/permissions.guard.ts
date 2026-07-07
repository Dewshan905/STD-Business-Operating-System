import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { PERMISSIONS_KEY } from "./permissions.decorator";
import { canAccessErp, hasAnyPermission, type ErpAction, type Permission } from "./permissions";

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user as { role?: string } | undefined;
    const explicitPermissions = this.reflector.getAllAndOverride<Permission[]>(PERMISSIONS_KEY, [context.getHandler(), context.getClass()]);

    if (explicitPermissions?.length) {
      if (hasAnyPermission(user?.role, explicitPermissions)) return true;
      throw new ForbiddenException("Insufficient permission");
    }

    const module = request.params?.module;
    if (module) {
      const action = this.actionFromRequest(request.method, request.params?.format);
      if (canAccessErp(user?.role, module, action)) return true;
      throw new ForbiddenException("Insufficient permission");
    }

    return true;
  }

  private actionFromRequest(method: string, format?: string): ErpAction {
    if (method === "POST") return "create";
    if (method === "PATCH") return "update";
    if (method === "DELETE") return "delete";
    if (format) return "export";
    return "read";
  }
}
