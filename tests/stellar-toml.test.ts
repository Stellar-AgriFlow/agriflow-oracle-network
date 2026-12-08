import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';

describe('SEP-0001 stellar.toml Specification', () => {
  const tomlPath = path.resolve(__dirname, '../apps/oracle-dashboard/public/.well-known/stellar.toml');

  it('verifies stellar.toml exists and conforms to SEP-0001 structure', () => {
    expect(fs.existsSync(tomlPath)).toBe(true);
    const content = fs.readFileSync(tomlPath, 'utf8');

    expect(content).toContain('VERSION = "2.0.0"');
    expect(content).toContain('NETWORK_PASSPHRASE = "Test SDF Network ; September 2015"');
    expect(content).toContain('ORG_NAME = "AgriFlow Decentralized Oracle Network"');
  });

  it('contains all 3 deployed Soroban oracle contracts', () => {
    const content = fs.readFileSync(tomlPath, 'utf8');

    expect(content).toContain('CDPNYD5ZF4HRQYF5CVWDD6DK5CTKYKXYOKE67JIIJCQVRMIGKJL2ANNS');
    expect(content).toContain('AgriPriceFeedContract');

    expect(content).toContain('CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK');
    expect(content).toContain('WeatherRiskOracleContract');

    expect(content).toContain('CCINIBRKMZK2J5SFXV3FXS5Q2ALCQ6C6DSUFMD5OEIVA7LLWGIKEX5AQ');
    expect(content).toContain('OracleStakingContract');
  });

  it('documents verified commodity tickers and regional weather codes', () => {
    const content = fs.readFileSync(tomlPath, 'utf8');

    expect(content).toContain('TICKER = "MAIZE"');
    expect(content).toContain('TICKER = "WHEAT"');
    expect(content).toContain('TICKER = "COCOA"');
    expect(content).toContain('CODE = "NG_KANO"');
    expect(content).toContain('CODE = "KE_RIFT"');
  });
});
