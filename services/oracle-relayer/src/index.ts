import 'dotenv/config';
import { OracleRelayerService } from './relayer';

async function main() {
  console.log('====================================================');
  console.log(' AgriFlow Oracle Network Relayer');
  console.log(' Target Network: Stellar Testnet (Soroban)');
  console.log('====================================================');

  const relayer = new OracleRelayerService();
  const runOnce = process.env.RUN_ONCE === 'true';
  const intervalMs = Number(process.env.RELAYER_INTERVAL_MS || 3_600_000);

  const results = await relayer.syncCycle();
  const failed = results.filter((r) => r.status === 'FAILED').length;

  if (runOnce) {
    process.exit(failed > 0 ? 1 : 0);
  }

  console.log(`[Relayer] Next cycle in ${Math.round(intervalMs / 1000)}s`);
  setInterval(() => {
    relayer.syncCycle().catch((err) => console.error('[Relayer] Cycle failed:', err));
  }, intervalMs);
}

main().catch((err) => {
  console.error('[Relayer Fatal Error]:', err);
  process.exit(1);
});
