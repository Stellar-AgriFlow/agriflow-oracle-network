import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';

describe('Docker & Container Orchestration Suite', () => {
  const rootDir = path.resolve(__dirname, '..');

  it('validates docker-compose.yml defines relayer, dashboard, and prometheus services', () => {
    const composePath = path.join(rootDir, 'docker-compose.yml');
    expect(fs.existsSync(composePath)).toBe(true);

    const content = fs.readFileSync(composePath, 'utf8');
    expect(content).toContain('oracle-relayer:');
    expect(content).toContain('oracle-dashboard:');
    expect(content).toContain('prometheus:');
    expect(content).toContain('CDPNYD5ZF4HRQYF5CVWDD6DK5CTKYKXYOKE67JIIJCQVRMIGKJL2ANNS');
    expect(content).toContain('CCINIBRKMZK2J5SFXV3FXS5Q2ALCQ6C6DSUFMD5OEIVA7LLWGIKEX5AQ');
  });

  it('validates Dockerfile.relayer and Dockerfile.dashboard exist', () => {
    const relayerDocker = path.join(rootDir, 'docker/Dockerfile.relayer');
    const dashboardDocker = path.join(rootDir, 'docker/Dockerfile.dashboard');
    const promConfig = path.join(rootDir, 'docker/prometheus.yml');

    expect(fs.existsSync(relayerDocker)).toBe(true);
    expect(fs.existsSync(dashboardDocker)).toBe(true);
    expect(fs.existsSync(promConfig)).toBe(true);
  });
});
