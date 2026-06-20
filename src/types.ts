export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  emoji: string;
}

export interface Coupon {
  id: string;
  title: string;
  description: string;
  emoji: string;
  code: string;
  isRedeemed: boolean;
  redeemedAt?: string;
}

export interface LoveLetter {
  id: string;
  title: string;
  category: string;
  peekText: string;
  fullText: string;
  emoji: string;
}

export interface ReasonType {
  id: number;
  title: string;
  description: string;
  emoji: string;
}
