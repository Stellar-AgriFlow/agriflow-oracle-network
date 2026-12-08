# Security Policy

The AgriFlow Oracle Network and the broader Stellar-AgriFlow decentralized ecosystem are committed to ensuring institutional security, cryptographic integrity, and tamper-resistance for agricultural Real-World Assets (RWA) and parametric climate risk settlement on Stellar and Soroban.

## Supported Versions

Security updates and critical patches are actively applied to the following release versions:

| Version | Supported | Notes |
| :--- | :---: | :--- |
| `0.1.x` | Yes | Active Testnet release & Soroban v22 protocol compatibility |
| `< 0.1.0` | No | Experimental preview releases |

## Reporting a Vulnerability

We deeply appreciate the efforts of the security research and Stellar ecosystem developer community in identifying vulnerabilities responsibly.

If you believe you have discovered a security vulnerability in:
- Soroban smart contracts (`contracts/agri-price-feed`, `contracts/weather-risk-oracle`, `contracts/oracle-staking`)
- Validator node CLI or hardware attestation protocols (`packages/node-cli`)
- Telemetry relayer daemon, TWAP workers, or consensus engines (`services/oracle-relayer`)
- Client SDKs (`packages/oracle-sdk`)

**Please DO NOT open a public issue.** Instead, report it privately through GitHub:

- **[Report a vulnerability](https://github.com/Stellar-AgriFlow/agriflow-oracle-network/security/advisories/new)** (GitHub Private Vulnerability Reporting). This is the only supported channel; reports reach the maintainers privately and can be turned into a coordinated advisory.
- **Maintainer**: [@LaPoshBaby](https://github.com/LaPoshBaby)

### What to Include in Your Report
1. Detailed description of the vulnerability and attack vector.
2. Step-by-step reproduction instructions or a minimal proof-of-concept (PoC) test case.
3. Estimated exploitability and economic risk (e.g. potential for deviance manipulation, collateral drainage, or replay attacks).
4. Any proposed remediations or patches.

## Response Targets

AgriFlow is maintained by a small team, so these are best-effort targets:

- **Acknowledgment**: within 3 business days.
- **Triage & severity assessment**: within 7 days.
- **Status updates**: at least weekly until resolved.
- **Disclosure**: coordinated with the reporter once a fix is merged and the testnet contracts are redeployed, and no later than 90 days after the report.

## Rewards

AgriFlow does not run a paid bug bounty program at this time. Valid reports are credited in the published advisory and in [CHANGELOG.md](./CHANGELOG.md) unless you ask to stay anonymous.

