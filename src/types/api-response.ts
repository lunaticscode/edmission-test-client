import type { ActivityFormValues } from "./ui";

interface ApiBaseResponse<D> {
  isError: boolean;
  data: D;
}

export type Category = string;
export type Tier = { label: string; score: number };

export interface GetActivityConstsResponse
  extends ApiBaseResponse<{
    categories: Category[];
    tiers: Tier[];
  }> {}

export interface GetActivityResponse
  extends ApiBaseResponse<ActivityFormValues & { _id: string }> {}
