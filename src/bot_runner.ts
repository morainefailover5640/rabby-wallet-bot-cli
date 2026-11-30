// Rabby Wallet (v1.2.5) — Execution Engine Configuration (build 21029d4a)
export interface StrategyConfig {
  readonly name: string;
  readonly version: string;
  readonly buildId: string;
  readonly maxSlippageBps: number;
  readonly priorityFeeMicroLamports: number;
  readonly simulationMode: boolean;
}

export const defaultConfig: StrategyConfig = {
  name: "Rabby Wallet",
  version: "v1.2.5",
  buildId: "21029d4a",
  maxSlippageBps: 108,
  priorityFeeMicroLamports: 25000,
  simulationMode: false,
};
