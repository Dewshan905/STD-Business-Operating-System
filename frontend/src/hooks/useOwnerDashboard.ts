import { useQuery } from "@tanstack/react-query";
import { getOwnerDashboard } from "../api/client";

export function useOwnerDashboard() {
  return useQuery({
    queryKey: ["owner-dashboard"],
    queryFn: getOwnerDashboard,
    retry: false,
    refetchInterval: 30000
  });
}

