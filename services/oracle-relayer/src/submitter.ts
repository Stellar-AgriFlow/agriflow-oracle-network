import {
  Address,
  BASE_FEE,
  Contract,
  Keypair,
  nativeToScVal,
  rpc,
  TransactionBuilder,
  xdr,
} from '@stellar/stellar-sdk';
import { SorobanTransactionPipeline } from './stellar/txPipeline';
import { WeatherSample } from './providers/weather';

export interface SubmitterConfig {
  rpcUrl: string;
  networkPassphrase: string;
  weatherOracleContractId: string;
  reporter: Keypair;
}

export interface SubmissionResult {
  region: string;
  status: 'SUCCESS' | 'FAILED';
  txHash?: string;
  error?: string;
}

/**
 * Builds the `report_weather` contract call for one weather sample.
 * Argument order must match `WeatherRiskOracleContract::report_weather`.
 */
export function buildReportWeatherOperation(
  contractId: string,
  reporterPublicKey: string,
  sample: WeatherSample
): xdr.Operation {
  const contract = new Contract(contractId);
  return contract.call(
    'report_weather',
    new Address(reporterPublicKey).toScVal(),
    xdr.ScVal.scvSymbol(sample.region),
    nativeToScVal(sample.rainfallMm, { type: 'u32' }),
    nativeToScVal(sample.historicalAvgRainfallMm, { type: 'u32' }),
    nativeToScVal(sample.droughtIndex, { type: 'u32' }),
    xdr.ScVal.scvBool(sample.extremeTempFlag)
  );
}

/**
 * Signs and submits weather observations to the WeatherRiskOracle contract,
 * one transaction per region, waiting for each to confirm.
 */
export class WeatherReportSubmitter {
  private server: rpc.Server;
  private pipeline: SorobanTransactionPipeline;

  constructor(private config: SubmitterConfig) {
    this.server = new rpc.Server(config.rpcUrl);
    this.pipeline = new SorobanTransactionPipeline({
      rpcUrl: config.rpcUrl,
      networkPassphrase: config.networkPassphrase,
    });
  }

  async submit(sample: WeatherSample): Promise<SubmissionResult> {
    const reporterKey = this.config.reporter.publicKey();
    try {
      const account = await this.server.getAccount(reporterKey);
      const tx = new TransactionBuilder(account, {
        fee: BASE_FEE,
        networkPassphrase: this.config.networkPassphrase,
      })
        .addOperation(buildReportWeatherOperation(this.config.weatherOracleContractId, reporterKey, sample))
        .setTimeout(60)
        .build();

      const { transaction, simulation } = await this.pipeline.simulateAndAssemble(tx);
      if (!simulation.isSuccess) {
        return { region: sample.region, status: 'FAILED', error: simulation.error };
      }

      transaction.sign(this.config.reporter);
      const sent = await this.pipeline.submitTransaction(transaction);
      if (sent.status === 'ERROR') {
        return { region: sample.region, status: 'FAILED', txHash: sent.hash, error: 'sendTransaction returned ERROR' };
      }

      const final = await this.pipeline.pollTransactionStatus(sent.hash);
      const ok = final.status === rpc.Api.GetTransactionStatus.SUCCESS;
      return { region: sample.region, status: ok ? 'SUCCESS' : 'FAILED', txHash: sent.hash };
    } catch (err) {
      return { region: sample.region, status: 'FAILED', error: (err as Error).message };
    }
  }
}
