-- Docker bootstrap seed for the current Prisma schema.
-- Password for all bootstrap users: ChangeMe#2026

INSERT INTO "Branch" ("id", "code", "name", "type", "address", "isOpen", "isActive", "createdAt", "updatedAt")
VALUES
  ('branch_main', 'MAIN', 'STD Main Clothing Store', 'RETAIL', 'Main Street, Sri Lanka', true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('branch_gen', 'GEN', 'STD General Retail Store', 'RETAIL', 'Main Street, Sri Lanka', true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('branch_wh1', 'WH1', 'STD Central Warehouse', 'WAREHOUSE', 'Warehouse Road, Sri Lanka', false, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("code") DO UPDATE SET
  "name" = EXCLUDED."name",
  "type" = EXCLUDED."type",
  "address" = EXCLUDED."address",
  "isOpen" = EXCLUDED."isOpen",
  "isActive" = true,
  "updatedAt" = CURRENT_TIMESTAMP;

INSERT INTO "User" (
  "id",
  "email",
  "fullName",
  "passwordHash",
  "role",
  "branchId",
  "refreshTokenHash",
  "failedLoginCount",
  "lockedUntil",
  "isActive",
  "createdAt",
  "updatedAt"
)
VALUES
  (
    'user_owner',
    'owner@std.lk',
    'STD Owner',
    '$2b$12$NXb9nHAsibzwszkaCK5WMO8gNv3Mb6XOH63T.lRs.ee4rm0vS8xra',
    'OWNER',
    NULL,
    NULL,
    0,
    NULL,
    true,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  ),
  (
    'user_manager',
    'manager@std.lk',
    'Branch Manager',
    '$2b$12$NXb9nHAsibzwszkaCK5WMO8gNv3Mb6XOH63T.lRs.ee4rm0vS8xra',
    'BRANCH_MANAGER',
    'branch_main',
    NULL,
    0,
    NULL,
    true,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  ),
  (
    'user_cashier',
    'cashier@std.lk',
    'Main Cashier',
    '$2b$12$NXb9nHAsibzwszkaCK5WMO8gNv3Mb6XOH63T.lRs.ee4rm0vS8xra',
    'CASHIER',
    'branch_main',
    NULL,
    0,
    NULL,
    true,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  )
ON CONFLICT ("email") DO UPDATE SET
  "fullName" = EXCLUDED."fullName",
  "passwordHash" = EXCLUDED."passwordHash",
  "role" = EXCLUDED."role",
  "branchId" = EXCLUDED."branchId",
  "refreshTokenHash" = NULL,
  "failedLoginCount" = 0,
  "lockedUntil" = NULL,
  "isActive" = true,
  "updatedAt" = CURRENT_TIMESTAMP;
