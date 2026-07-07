import { Banknote, Crown, Plus, Store, UserCog } from "lucide-react";
import type { LoginRole, Workplace } from "./types";

export const workplaces: Workplace[] = [
  {
    id: "owner",
    name: "Owner",
    subtitle: "Head Office",
    type: "OWNER",
    icon: Crown
  },
  {
    id: "shop1",
    name: "Shop 01 - Dankotuwa",
    subtitle: "Retail Branch (All Items)",
    type: "SHOP",
    icon: Store
  },
  {
    id: "shop2",
    name: "Shop 02 - Dankotuwa",
    subtitle: "Retail Branch (Clothes)",
    type: "SHOP",
    icon: Store
  },
  {
    id: "add-branch",
    name: "Add Branch",
    subtitle: "Coming soon",
    icon: Plus,
    disabled: true
  }
];

export const shopRoles: LoginRole[] = [
  {
    id: "manager",
    name: "Manager",
    subtitle: "Branch operations",
    value: "BRANCH_MANAGER",
    icon: UserCog
  },
  {
    id: "cashier",
    name: "Cashier",
    subtitle: "Point of sale",
    value: "CASHIER",
    icon: Banknote
  }
];

export const ownerRole: LoginRole = {
  id: "owner",
  name: "Owner",
  subtitle: "Head Office",
  value: "OWNER",
  icon: Crown
};

export function findWorkplace(id?: string) {
  return workplaces.find((workplace) => workplace.id === id && !workplace.disabled);
}

export function findRole(id?: string) {
  return shopRoles.find((role) => role.id === id);
}
