import { BadRequestException } from "@nestjs/common";
import { ErpService } from "./erp.service";

describe("ErpService", () => {
  it("rejects unknown modules", async () => {
    const service = new ErpService({} as never);
    await expect(service.list("unknown", {})).rejects.toBeInstanceOf(BadRequestException);
  });
});

