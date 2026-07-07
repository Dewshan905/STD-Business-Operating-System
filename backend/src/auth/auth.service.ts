import { ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService
  ) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    if (!user.isActive) {
      throw new UnauthorizedException("Invalid credentials");
    }

    if (user.lockedUntil && user.lockedUntil > new Date()) {
      throw new ForbiddenException("Account locked");
    }

    const valid = await bcrypt.compare(password, user.passwordHash);

    if (!valid) {
      await this.prisma.user.update({
        where: {
          id: user.id,
        },
        data: {
          failedLoginCount: {
            increment: 1,
          },
          lockedUntil:
            user.failedLoginCount >= 4
              ? new Date(Date.now() + 15 * 60 * 1000)
              : null,
        },
      });

      throw new UnauthorizedException("Invalid credentials");
    }

    const tokens = await this.issueTokens(
      user.id,
      user.email,
      user.role,
      user.branchId ?? undefined
    );

    await this.prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        refreshTokenHash: await bcrypt.hash(tokens.refreshToken, 12),
        failedLoginCount: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
      },
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        branchId: user.branchId,
      },
      ...tokens,
    };
  }

  async refresh(refreshToken: string) {
    const payload = this.jwt.verify(refreshToken, {
      secret:
        this.config.get<string>("JWT_REFRESH_SECRET") ??
        "development-refresh-secret",
    }) as { sub: string };

    const user = await this.prisma.user.findUnique({
      where: {
        id: payload.sub,
      },
    });

    if (!user?.refreshTokenHash) {
      throw new UnauthorizedException("Invalid refresh token");
    }

    const valid = await bcrypt.compare(
      refreshToken,
      user.refreshTokenHash
    );

    if (!valid) {
      throw new UnauthorizedException("Invalid refresh token");
    }

    return this.issueTokens(
      user.id,
      user.email,
      user.role,
      user.branchId ?? undefined
    );
  }

  private async issueTokens(
    sub: string,
    email: string,
    role: string,
    branchId?: string
  ) {
    const payload = {
      sub,
      email,
      role,
      branchId,
    };

    const accessToken = await this.jwt.signAsync(payload, {
      secret:
        this.config.get<string>("JWT_ACCESS_SECRET") ??
        "development-access-secret",
      expiresIn:
        this.config.get<string>("JWT_ACCESS_EXPIRES_IN") ?? "15m",
    });

    const refreshToken = await this.jwt.signAsync(payload, {
      secret:
        this.config.get<string>("JWT_REFRESH_SECRET") ??
        "development-refresh-secret",
      expiresIn:
        this.config.get<string>("JWT_REFRESH_EXPIRES_IN") ?? "7d",
    });

    return {
      accessToken,
      refreshToken,
    };
  }
}
