import { describe, it, expect } from 'vitest';
import { runSimulatedOracleCycle } from '../scripts/simulate-oracle-cycle';
import { benchmarkOracleSubmission } from '../scripts/benchmark-oracle-costs';
import { getContractVerificationConfig } from '../scripts/verify-testnet-contracts';

describe('Operational & Benchmarking Scripts Suite', () => {
  it('correctly filters anomalous outliers and computes EWMA volatility in oracle cycle', () => {
    const raw = [4.38, 4.40, 4.42, 4.41, 12.50 /* extreme outlier */, 4.43];
    const result = runSimulatedOracleCycle(raw);

    expect(result.feedCount).toBe(5);
    expect(result.filteredOutliers).toBe(1);
    expect(result.medianPriceCents).toBeGreaterThan(430);
    expect(result.medianPriceCents).toBeLessThan(450);
    expect(result.status).toBe('SUCCESS');
  });

  it('provides precise Soroban CPU, memory, and XLM fee benchmarks', () => {
    const priceBench = benchmarkOracleSubmission('PRICE_FEED_UPDATE');
    expect(priceBench.cpuInstructions).toBeGreaterThan(100_000);
    expect(priceBench.estimatedCostXlm).toBeLessThan(0.001);

    const weatherBench = benchmarkOracleSubmission('WEATHER_TELEMETRY');
    expect(weatherBench.memoryBytes).toBeGreaterThan(10_000);

    const stakeBench = benchmarkOracleSubmission('STAKE_REGISTRATION');
    expect(stakeBench.baseFeeStroops).toBe(200);
  });

  it('validates testnet contract addresses and RPC configuration', () => {
    const cfg = getContractVerificationConfig();
    expect(cfg.allDeployed).toBe(true);
    expect(cfg.priceFeedContract).toBe('CDPNYD5ZF4HRQYF5CVWDD6DK5CTKYKXYOKE67JIIJCQVRMIGKJL2ANNS');
    expect(cfg.weatherOracleContract).toBe('CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK');
    expect(cfg.stakingContract).toBe('CCINIBRKMZK2J5SFXV3FXS5Q2ALCQ6C6DSUFMD5OEIVA7LLWGIKEX5AQ');
    expect(cfg.rpcEndpoint).toBe('https://soroban-testnet.stellar.org');
  });
});
