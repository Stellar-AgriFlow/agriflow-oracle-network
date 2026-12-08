import { Keypair } from '@stellar/stellar-sdk';
import { CommodityDataProvider } from './providers/commodity';
import { WeatherDataProvider } from './providers/weather';
import { SubmissionResult, WeatherReportSubmitter } from './submitter';

export interface RelayerConfig {
  rpcUrl: string;
  networkPassphrase: string;
  weatherOracleContractId?: string;
  /** Reporter secret seed. When absent the relayer runs in dry-run mode and submits nothing. */
  reporterSecretKey?: string;
}

export function loadRelayerConfig(env: NodeJS.ProcessEnv = process.env): RelayerConfig {
  return {
    rpcUrl: env.SOROBAN_RPC_URL || env.STELLAR_RPC_URL || 'https://soroban-testnet.stellar.org',
    networkPassphrase: env.STELLAR_NETWORK_PASSPHRASE || 'Test SDF Network ; September 2015',
    weatherOracleContractId: env.WEATHER_ORACLE_CONTRACT_ID,
    reporterSecretKey: env.REPORTER_SECRET_KEY,
  };
}

export class OracleRelayerService {
  private commodityProvider = new CommodityDataProvider();
  private weatherProvider = new WeatherDataProvider();
  private submitter?: WeatherReportSubmitter;

  constructor(private config: RelayerConfig = loadRelayerConfig()) {
    if (config.reporterSecretKey && config.weatherOracleContractId) {
      this.submitter = new WeatherReportSubmitter({
        rpcUrl: config.rpcUrl,
        networkPassphrase: config.networkPassphrase,
        weatherOracleContractId: config.weatherOracleContractId,
        reporter: Keypair.fromSecret(config.reporterSecretKey),
      });
    }
  }

  get isDryRun(): boolean {
    return !this.submitter;
  }

  async syncCycle(): Promise<SubmissionResult[]> {
    console.log('[Relayer] Starting oracle synchronization cycle...');

    // Commodity prices still come from a static reference table (see providers/commodity.ts),
    // so they are logged but never submitted on-chain as if they were live market data.
    const prices = await this.commodityProvider.fetchLatestPrices();
    console.log(`[Relayer] ${prices.length} commodity reference prices (static, not submitted):`);
    for (const p of prices) {
      console.log(`  - ${p.commodity}: $${(p.priceRaw / Math.pow(10, p.decimals)).toFixed(2)}`);
    }

    const weather = await this.weatherProvider.fetchRegionalWeather();
    console.log(`[Relayer] Fetched ${weather.length} regional weather observations:`);
    for (const w of weather) {
      console.log(
        `  - ${w.region}: rainfall ${w.rainfallMm}mm / avg ${w.historicalAvgRainfallMm}mm | drought ${w.droughtIndex}/100 | source ${w.source ?? 'unknown'}`
      );
    }

    if (!this.submitter) {
      console.log('[Relayer] Dry run: set REPORTER_SECRET_KEY and WEATHER_ORACLE_CONTRACT_ID to submit on-chain.');
      return [];
    }

    const results: SubmissionResult[] = [];
    for (const w of weather) {
      if (w.source !== 'open-meteo') {
        console.log(`[Relayer] Skipping ${w.region}: no live observation (Open-Meteo request failed).`);
        continue;
      }
      const result = await this.submitter.submit(w);
      results.push(result);
      console.log(
        `[Relayer] ${result.region}: ${result.status}${result.txHash ? ` tx=${result.txHash}` : ''}${result.error ? ` error=${result.error}` : ''}`
      );
    }
    return results;
  }
}
