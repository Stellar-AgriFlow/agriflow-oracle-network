import { describe, it, expect } from 'vitest';
import { Keypair, Operation, scValToNative } from '@stellar/stellar-sdk';
import { buildReportWeatherOperation } from '../src/submitter';
import { loadRelayerConfig, OracleRelayerService } from '../src/relayer';
import type { WeatherSample } from '../src/providers/weather';

const CONTRACT_ID = 'CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK';

describe('WeatherReportSubmitter', () => {
  it('builds a report_weather invocation with arguments in contract order', () => {
    const reporter = Keypair.random().publicKey();
    const sample: WeatherSample = {
      region: 'NG_KANO',
      rainfallMm: 42,
      historicalAvgRainfallMm: 115,
      droughtIndex: 63,
      extremeTempFlag: true,
      source: 'open-meteo',
    };

    const op = Operation.fromXDRObject(buildReportWeatherOperation(CONTRACT_ID, reporter, sample)) as any;
    const invoke = op.func.invokeContract;

    expect(op.type).toBe('invokeHostFunction');
    expect(String(invoke.functionName)).toBe('report_weather');
    const args = invoke.args.map((a: any) => scValToNative(a));
    expect(args).toEqual([reporter, 'NG_KANO', 42, 115, 63, true]);
  });
});

describe('OracleRelayerService config', () => {
  it('runs in dry-run mode when no reporter secret is configured', () => {
    const service = new OracleRelayerService(loadRelayerConfig({ WEATHER_ORACLE_CONTRACT_ID: CONTRACT_ID }));
    expect(service.isDryRun).toBe(true);
  });

  it('enables submission when a reporter secret and contract ID are set', () => {
    const service = new OracleRelayerService(
      loadRelayerConfig({ WEATHER_ORACLE_CONTRACT_ID: CONTRACT_ID, REPORTER_SECRET_KEY: Keypair.random().secret() })
    );
    expect(service.isDryRun).toBe(false);
  });

  it('prefers SOROBAN_RPC_URL from .env.example naming', () => {
    const cfg = loadRelayerConfig({ SOROBAN_RPC_URL: 'https://rpc.example' });
    expect(cfg.rpcUrl).toBe('https://rpc.example');
  });
});
