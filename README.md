# AgriFlow Oracle Network

<p align="center">
  <a href="https://agriflow-oracle-dashboard.vercel.app">
    <img src="./logo.svg" alt="AgriFlow Protocol Logo" width="130" height="130" />
  </a>
</p>

<h2 align="center">Institutional-Grade Agricultural Commodity Benchmarks & Parametric Climate Risk Protocol on Stellar & Soroban</h2>

<p align="center">
  <strong>Decentralized Price Oracles • Satellite Weather Telemetry • Validator Economic Staking & Slashing</strong>
</p>

<p align="center">
  <a href="https://github.com/Stellar-AgriFlow/agriflow-oracle-network/actions/workflows/ci.yml"><img src="https://github.com/Stellar-AgriFlow/agriflow-oracle-network/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/Stellar-AgriFlow/agriflow-oracle-network/actions/workflows/oracle-ci.yml"><img src="https://github.com/Stellar-AgriFlow/agriflow-oracle-network/actions/workflows/oracle-ci.yml/badge.svg" alt="Oracle CI Status" /></a>
  <a href="https://github.com/Stellar-AgriFlow/agriflow-oracle-network/actions/workflows/security-audit.yml"><img src="https://github.com/Stellar-AgriFlow/agriflow-oracle-network/actions/workflows/security-audit.yml/badge.svg" alt="Security Audit" /></a>
  <a href="https://stellar.expert/explorer/testnet"><img src="https://img.shields.io/badge/Network-Stellar%20Testnet-blue?style=flat&logo=stellar&logoColor=white" alt="Stellar Testnet" /></a>
  <a href="https://soroban.stellar.org"><img src="https://img.shields.io/badge/Smart%20Contracts-Soroban%20v22%20Rust-orange?style=flat&logo=rust&logoColor=white" alt="Soroban Rust" /></a>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Frontend-Next.js%2014-black?style=flat&logo=next.js&logoColor=white" alt="Next.js 14" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://prometheus.io"><img src="https://img.shields.io/badge/Telemetry-Prometheus-E6522C?style=flat&logo=prometheus&logoColor=white" alt="Prometheus" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-blue?style=flat" alt="Apache 2.0 License" /></a>
  <a href="./apps/oracle-dashboard/public/.well-known/stellar.toml"><img src="https://img.shields.io/badge/Standard-SEP--0001%20Verified-brightgreen?style=flat" alt="SEP-0001" /></a>
</p>

---

## 🌟 Executive Overview

The **AgriFlow Oracle Network** is a mission-critical, tamper-resistant decentralized oracle infrastructure engineered natively for the **Stellar Network** and **Soroban smart contract environment**.

It bridges global agricultural commodity exchanges (CBOT, ICE, World Bank) and satellite climate observation feeds (Open-Meteo, NOAA) with Soroban smart contracts, providing verifiable real-world data feeds that power:
- **Transparent Real-World Asset (RWA) Collateralization**: High-frequency spot benchmarks and 20-period Time-Weighted Average Price (TWAP) calculation for electronic Negotiable Warehouse Receipts (eNWR) and forward harvest financing.
- **Parametric Zero-Claim Crop Insurance**: Programmatic payouts triggered autonomously by precipitation deficits and satellite drought severity indices with zero claims paperwork.
- **Decentralized Economic Security**: Validator nodes staking collateral in XLM, governed by an on-chain 17,280-ledger unbonding delay window and an automated 10% collateral slashing penalty for reporting deviances.

---

## 🧭 Project Status (read this first)

AgriFlow is an **early-stage, testnet-only** project. Here is what works today and what is still simulated:

| Component | Status |
| :--- | :--- |
| Soroban contracts (`agri-price-feed`, `weather-risk-oracle`, `oracle-staking`) | ✅ Implemented, 21 unit tests passing, `clippy -D warnings` clean |
| Testnet deployment | ✅ Redeployed on 2026-12-08 from current `main` (includes the 2026-11-05 → 2026-11-10 security fixes). One reporter/operator is registered with 5,000 test XLM staked. Weather reports for all 5 basins come from live Open-Meteo data via the relayer; the single MAIZE price on-chain is a **manual test seed**. |
| Oracle relayer (`services/oracle-relayer`) | 🟡 Submits live Open-Meteo weather observations to `WeatherRiskOracle` (signed `report_weather` txs), every 6 hours via the [Oracle Relayer workflow](.github/workflows/oracle-relayer.yml). Commodity prices come from a **static reference table** and are not submitted until a real market data source is wired in |
| Transaction signing | 🟡 Software Ed25519 signer. `HsmMockSigner` is an interface stub — **no hardware HSM / Nitro Enclave is in use** |
| TypeScript SDK (`packages/oracle-sdk`) | 🟡 Price/weather reads and analytics are implemented. `OracleStakingClient` is currently an **in-memory mock** and does not read the staking contract |
| Dashboard (`apps/oracle-dashboard`) | 🟡 Links to the live contracts; staking table and policy simulator use **mock data** |

Turning the 🟡 items into real, on-chain integrations is the main focus of open issues — see [Contributing via Stellar Wave](#-contributing-via-stellar-wave).

---

## 🚀 Stellar Testnet Deployments

All three Soroban smart contracts are deployed and initialized on the **Stellar Testnet**:

| Smart Contract | Contract ID | Explorer Link | Function |
| :--- | :--- | :--- | :--- |
| **`AgriPriceFeedContract`** | `CDPNYD5ZF4HRQYF5CVWDD6DK5CTKYKXYOKE67JIIJCQVRMIGKJL2ANNS` | [Stellar Expert Explorer](https://stellar.expert/explorer/testnet/contract/CDPNYD5ZF4HRQYF5CVWDD6DK5CTKYKXYOKE67JIIJCQVRMIGKJL2ANNS) | Spot commodity benchmarks, TWAP, and staleness SLAs |
| **`WeatherRiskOracleContract`** | `CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK` | [Stellar Expert Explorer](https://stellar.expert/explorer/testnet/contract/CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK) | Regional rainfall, drought & flood parametric indices |
| **`OracleStakingContract`** | `CCINIBRKMZK2J5SFXV3FXS5Q2ALCQ6C6DSUFMD5OEIVA7LLWGIKEX5AQ` | [Stellar Expert Explorer](https://stellar.expert/explorer/testnet/contract/CCINIBRKMZK2J5SFXV3FXS5Q2ALCQ6C6DSUFMD5OEIVA7LLWGIKEX5AQ) | Validator collateral staking, unbonding queue & slashing |
| **Primary Reporter Node** | `GCL7UUKY7EE3OL5ROR3V3PFPRONI7RBCJ5S5BRFF4SO5LBDUH3QEXBTY` | [Stellar Expert Explorer](https://stellar.expert/explorer/testnet/account/GCL7UUKY7EE3OL5ROR3V3PFPRONI7RBCJ5S5BRFF4SO5LBDUH3QEXBTY) | Deployer and authorized reporter account (software key) |

### Testnet Transactions (2026-12-08 deployment)
- **Price Feed `initialize`**: [`8a400bcc1d...`](https://stellar.expert/explorer/testnet/tx/8a400bcc1d384c50d1a7aae89e78a116dfd999bac6dd8c9741e40e4ec420604e)
- **Price Feed `add_reporter`**: [`f407ccdb14...`](https://stellar.expert/explorer/testnet/tx/f407ccdb14a9277081e73b0c49f8a204ad1315b109d7ee03eab9a838cae9e892)
- **Maize `set_price`** (test seed: 4.42 USD): [`7b4cfc85fc...`](https://stellar.expert/explorer/testnet/tx/7b4cfc85fcb8cac514dbba9f6842c5f12d6ed2345ab690b813bda8cc80b5ffd0)
- **Weather Oracle `initialize`**: [`e291dd9d75...`](https://stellar.expert/explorer/testnet/tx/e291dd9d75b3e53d45124fdd46ae24cd69e1991f01fb556975c0f55b1c034b2c)
- **Weather Oracle `add_reporter`**: [`b8f1ae378a...`](https://stellar.expert/explorer/testnet/tx/b8f1ae378a5c7a2581144201c9c31454e50ea2bfaf2cdbed3de0621fd448404f)
- **`NG_KANO` `report_weather`** (test seed): [`f1aaf27115...`](https://stellar.expert/explorer/testnet/tx/f1aaf27115be638c0e6c08f9ab6a55e460906e82af691f260c3c95c950da5dd2)
- **Staking `initialize`** (min stake 5,000 XLM, 17,280-ledger unbonding): [`bda6da871b...`](https://stellar.expert/explorer/testnet/tx/bda6da871ba0082fb435bc84ecc42655b5608f79a1e944f53080909fb741dc21)
- **Staking `set_stake_token`** (native XLM SAC): [`22f7f9ba8c...`](https://stellar.expert/explorer/testnet/tx/22f7f9ba8cffdaf209788d6d24c6ae737ce4ae45de52d2868b1874cbeb1ead37)
- **Staking `register_operator`** (5,000 XLM): [`c346cb320b...`](https://stellar.expert/explorer/testnet/tx/c346cb320becd4367b32398b396e45cc5b08e544829faa3d9e47055a0d15036f)
- **Staking `record_report`**: [`aff1b082a7...`](https://stellar.expert/explorer/testnet/tx/aff1b082a7c80f3f3b11fa3d6bceb8507f9e119398b6787b6546cb63e4ad8283)

Relayer submissions after this deployment, e.g. the first live Open-Meteo cycle: [`d231d8af0e...`](https://stellar.expert/explorer/testnet/tx/d231d8af0e1e1fee76ead1145c04d624e7b5632f22c0a1e7c76506d8edc1aac7) (NG_KANO), [`00aebc681c...`](https://stellar.expert/explorer/testnet/tx/00aebc681cd99d12d1a87414d25a233912599f2485da1f73ff119fa79e33dbf6) (KE_RIFT), [`e806182769...`](https://stellar.expert/explorer/testnet/tx/e806182769881f7f578fe6c357129b0e1f3fbf2c427c569b4ae4867714fbb49e) (GH_ASHANTI), [`7c94011c51...`](https://stellar.expert/explorer/testnet/tx/7c94011c5140826fdc316e2787be1dbb25b1bd5de8402f76d7ea7fc7f9d7b937) (CI_SASSANDRA), [`725e3fa99f...`](https://stellar.expert/explorer/testnet/tx/725e3fa99f993f7a0af2408f7c5a6e534c73a96550ca72b41ee92d3004340fac) (BR_MATO_GROSSO). See the [contract's history](https://stellar.expert/explorer/testnet/contract/CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK) for later cycles.

Live dashboard: **https://agriflow-oracle-dashboard.vercel.app**

The first deployment (2026-11-03/04) used contracts `CDE2KRZ2…GEI7`, `CCC6PHP7…PHN` and `CCFDDSJP…ODN`. Those are superseded and should not be used.

---

## 🏛️ End-to-End System Architecture

```mermaid
flowchart TD
    subgraph PhysicalWorld["Physical World & Exchange Data Sources"]
        CBOT["CBOT / CME Grain Feeds"]
        ICE["ICE Cocoa & Coffee Feeds"]
        WB["World Bank Commodity Indices"]
        METEO["Open-Meteo Satellite Precipitation"]
        NOAA["NOAA Climate Anomaly Models"]
    end

    subgraph OffChain["Off-Chain Relayer & Consensus Engine"]
        RELAYER["AgriFlow Oracle Relayer Daemon<br/>(services/oracle-relayer)"]
        HSM["Ed25519 Signer<br/>(HSM interface planned)"]
        MAD["Median Absolute Deviation (MAD)<br/>Outlier Filtering (>10%)"]
        PROMETHEUS["Prometheus Exporter (:9100)<br/>& K8s Health Probes (/healthz)"]
        NODECLI["@agriflow/node-cli<br/>Independent Validator Daemons"]
    end

    subgraph Soroban["Soroban Smart Contract Runtime (Stellar Testnet)"]
        PRICE_CONTRACT["AgriPriceFeedContract<br/>- 6 Commodities (USD)<br/>- Staleness SLA Protection<br/>- 20-Period TWAP Window<br/>- TTL Auto-Bump (300k Ledgers)"]
        WEATHER_CONTRACT["WeatherRiskOracleContract<br/>- 5 Agricultural Basins<br/>- Drought Severity (0-100)<br/>- Flood Precipitation Gauges<br/>- Programmatic Trigger Logic"]
        STAKING_CONTRACT["OracleStakingContract<br/>- Min 5,000 XLM Collateral<br/>- 17,280 Ledger Unbonding<br/>- 10% Deviance Slashing<br/>- Reporter Reward Distribution"]
    end

    subgraph Downstream["Decentralized Consumers & Protocols"]
        ST_FINANCE["Agricultural Finance (Loans & Collateral)"]
        ST_RECEIPTS["Warehouse Receipts (eNWR RWA Tokenization)"]
        ST_INSURANCE["Parametric Insurance Risk Pools"]
        DASHBOARD["Oracle Dashboard (Next.js 14)"]
    end

    PhysicalWorld --> RELAYER
    PhysicalWorld --> NODECLI
    RELAYER --- HSM
    RELAYER --- MAD
    RELAYER --- PROMETHEUS
    NODECLI --> MAD

    MAD -- Signed Invocations --> Soroban
    Soroban --> PRICE_CONTRACT
    Soroban --> WEATHER_CONTRACT
    Soroban --> STAKING_CONTRACT

    PRICE_CONTRACT --> ST_FINANCE
    PRICE_CONTRACT --> ST_RECEIPTS
    WEATHER_CONTRACT --> ST_INSURANCE
    STAKING_CONTRACT --> DASHBOARD
    PRICE_CONTRACT --> DASHBOARD
    WEATHER_CONTRACT --> DASHBOARD
```

---

## 🌾 Supported Commodity Feeds & Agricultural Basins

### 1. Verified Commodity Benchmarks
| Commodity | Ticker | Unit | Staleness SLA | Base Currency | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Maize (Corn)** | `MAIZE` | USD / bushel | 3,600s (1 hr) | USD / USDC | Cereal benchmark for East and West Africa staple grain pricing |
| **Wheat (Soft Red)** | `WHEAT` | USD / bushel | 3,600s (1 hr) | USD / USDC | Commercial milling wheat benchmark for regional bakers & cooperatives |
| **Cocoa (Grade 1)** | `COCOA` | USD / metric ton | 3,600s (1 hr) | USD / USDC | Premium bulk bean benchmark for Côte d'Ivoire & Ghana export contracts |
| **Coffee (Arabica)** | `COFFEE` | USD / lb | 3,600s (1 hr) | USD / USDC | Washed highland Arabica benchmark for East Africa specialty producers |
| **Soybeans (Yellow #2)** | `SOYBEANS` | USD / bushel | 3,600s (1 hr) | USD / USDC | High-protein oilseed benchmark for animal feed and industrial processing |
| **Fertilizer (DAP)** | `FERTILIZER` | USD / metric ton | 7,200s (2 hrs) | USD / USDC | Diammonium Phosphate input cost reference for planting season loans |

### 2. Parametric Weather & Drought Basins
| Region | Basin Code | Agricultural Basin | Telemetry Source | Default Drought Trigger | Primary Crops |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Northern Nigeria** | `NG_KANO` | Kano / Kaduna Cereal Belt | Open-Meteo Satellite | 75 / 100 | Maize, Sorghum, Millet |
| **Kenya** | `KE_RIFT` | Rift Valley Highlands Zone | Open-Meteo Satellite | 70 / 100 | Maize, Wheat, Tea |
| **Ghana** | `GH_ASHANTI` | Ashanti Forest Basin | Open-Meteo Satellite | 70 / 100 | Cocoa, Cassava, Plantain |
| **Côte d’Ivoire** | `CI_SASSANDRA` | Bas-Sassandra Forest Belt | Open-Meteo Satellite | 70 / 100 | Cocoa, Robusta Coffee, Palm Oil |
| **Brazil** | `BR_MATO_GROSSO` | Cerrado Savannah Basin | Open-Meteo Satellite | 80 / 100 | Soybeans, Second-Crop Corn |

---

## 📊 Interactive Dashboard & Visualization Showcase

The `apps/oracle-dashboard` is an institutional monitoring suite built with Next.js 14 and pure React SVG vector math — completely free of heavy external charting dependencies:

### 1. Bollinger Bands Volatility Envelope (Pure React SVG)
Displays 20-period moving average, ±2σ volatility envelopes, and %B channel positions across commodities to trigger collateral margin calls and liquidation warnings:

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ BOLLINGER BANDS VOLATILITY ENVELOPE (Pure React SVG)                                     │
│ Commodity: MAIZE (USD/bu)                                                                │
│                                                                                          │
│  Price ($)                                                                               │
│   4.60 ┤               . - - - - - Upper Band (+2σ: $4.58)                               │
│   4.42 ┤─────────────*──────────────────────── Current Spot Price: $4.42                │
│   4.40 ┤        . - - - - - - - - - 20-Period Simple Moving Average ($4.39)              │
│   4.20 ┤ - - - - - - - - - - - - - Lower Band (-2σ: $4.20)                               │
│        └───────┬───────┬───────┬───────┬───────┬───────┬────────► Time                   │
│               T-6     T-5     T-4     T-3     T-2     T-1    NOW                         │
│                                                                                          │
│  Volatility (EWMA): 2.41%   Bandwidth: 8.65%   %B Position: 0.579 (Equilibrium)          │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 2. 12-Month Agricultural Seasonality Index Curve
Visualizes annual harvest gluts vs. lean-season price dynamics to adjust loan restructuring schedules and warehouse receipt loan-to-value (LTV) limits:

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 12-MONTH AGRICULTURAL SEASONALITY INDEX (Baseline: 100.0)                                │
│                                                                                          │
│  Index                                                                                   │
│   120 ┤                      *---*  (Peak Lean Season: Aug-Sep)                          │
│   110 ┤                *---*       *                                                     │
│   100 ┤─────────*────*──────────────*──────────── (Baseline)                             │
│    90 ┤       *                      *---*                                               │
│    80 ┤  *---*                            *---*  (Harvest Glut: Nov-Jan)                 │
│       └───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───► Month                            │
│          Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec                                 │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 3. Staking & Slashing Panel (mock data)
Shows operator stake, voting weight, uptime and slashing history. It currently renders sample operators from `OracleStakingSection.tsx`; wiring it to the on-chain `oracle-staking` contract is an open task.

---

## 🌐 Frontend Deployment Guide

The `oracle-dashboard` application is built with Next.js 14 and Tailwind CSS. It is fully decoupled and can be deployed with zero backend dependencies:

### Deployment Options Matrix
| Target | Command / Path | Build Time | Best For |
| :--- | :--- | :--- | :--- |
| **Vercel** | `vercel --prod` | ~45s | Production CDN, automatic edge preview deployments |
| **Docker Compose** | `docker compose up -d oracle-dashboard` | ~60s | Self-hosted Linux clusters, Kubernetes sidecars |
| **Node.js PM2** | `pnpm --filter oracle-dashboard build && pnpm start` | ~30s | Dedicated on-premise application servers |

### Option A: 1-Click / CLI Deploy to Vercel
```bash
# Navigate to the dashboard application directory
cd apps/oracle-dashboard

# Deploy directly via Vercel CLI
vercel --prod
```

#### Required Environment Variables
Configure the following environment variables in the Vercel Dashboard (`Settings -> Environment Variables`):

| Variable | Recommended Value | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_PRICE_FEED_CONTRACT` | `CDPNYD5ZF4HRQYF5CVWDD6DK5CTKYKXYOKE67JIIJCQVRMIGKJL2ANNS` | Testnet Price Feed Contract ID |
| `NEXT_PUBLIC_WEATHER_ORACLE_CONTRACT` | `CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK` | Testnet Weather Oracle Contract ID |
| `NEXT_PUBLIC_STAKING_CONTRACT` | `CCINIBRKMZK2J5SFXV3FXS5Q2ALCQ6C6DSUFMD5OEIVA7LLWGIKEX5AQ` | Testnet Validator Staking Contract ID |
| `NEXT_PUBLIC_SOROBAN_RPC_URL` | `https://soroban-testnet.stellar.org` | Stellar Soroban RPC Endpoint |
| `NEXT_PUBLIC_STELLAR_NETWORK_PASSPHRASE` | `Test SDF Network ; September 2015` | Testnet Network Identifier |
| `NEXT_PUBLIC_EXPLORER_URL` | `https://stellar.expert/explorer/testnet` | Block Explorer URL |

### Option B: Containerized Deploy via Docker Compose
A production multi-stage `Dockerfile.dashboard` is included in `docker/`:

```bash
# Clone and launch dashboard microservice
git clone https://github.com/Stellar-AgriFlow/agriflow-oracle-network.git
cd agriflow-oracle-network
docker compose up -d oracle-dashboard

# Inspect container logs
docker compose logs -f oracle-dashboard
```
The dashboard will be accessible immediately at `http://localhost:3000`.

### Option C: Production Monorepo Build & Serve
```bash
# Install workspace dependencies
pnpm install

# Build only the dashboard workspace
pnpm --filter oracle-dashboard build

# Run in production mode on port 3000
pnpm --filter oracle-dashboard start
```

---

## 💻 Developer Integration Guide

### 1. In Soroban Smart Contracts (Rust)
Call the `AgriPriceFeedContract` directly using Soroban cross-contract client invocations:

```rust
use soroban_sdk::{contractclient, symbol_short, Address, Env};

// Import or declare client interface
#[contractclient(name = "AgriPriceFeedClient")]
pub trait AgriPriceFeedTrait {
    fn get_price_safe(env: Env, commodity: soroban_sdk::Symbol, max_age_secs: u64) -> PriceRecord;
}

pub fn evaluate_warehouse_collateral(
    env: &Env,
    oracle_address: &Address,
    bushels: i128
) -> i128 {
    // Instantiate oracle client pointing to deployed contract address
    let oracle = AgriPriceFeedClient::new(env, oracle_address);

    // Query verified spot price ensuring max staleness of 1 hour (3600 seconds)
    let feed = oracle.get_price_safe(&symbol_short!("MAIZE"), &3600);

    // Compute loan collateral value in USD cents ($4.42/bushel -> 442)
    (bushels * feed.price) / 100
}
```

### 2. In TypeScript & Web3 Applications
```bash
pnpm add @agriflow/oracle-sdk @stellar/stellar-sdk
```

```typescript
import { AgriOracleClient, OracleStakingClient } from '@agriflow/oracle-sdk';

const oracle = new AgriOracleClient({
  priceFeedContractId: 'CDPNYD5ZF4HRQYF5CVWDD6DK5CTKYKXYOKE67JIIJCQVRMIGKJL2ANNS',
  weatherOracleContractId: 'CC4QXMZ35WFW5TXU7WD56BGSB5O27GC6AAJALM35KQ76RC4NWXPTJMMK',
  rpcUrl: 'https://soroban-testnet.stellar.org',
});

// 1. Fetch current Maize spot benchmark
const maize = await oracle.getCommodityPrice('MAIZE');
console.log(`Maize Benchmark: $${maize.formattedPrice} (Confidence: ${maize.confidence}%)`);

// 2. Query satellite drought index for Northern Nigeria
const weather = await oracle.getWeatherMetrics('NG_KANO');
console.log(`Drought Index: ${weather.droughtIndex}/100, Status: ${weather.status}`);

// 3. Query validator staking collateral and SLA
const staking = new OracleStakingClient({
  contractId: 'CCINIBRKMZK2J5SFXV3FXS5Q2ALCQ6C6DSUFMD5OEIVA7LLWGIKEX5AQ',
  rpcUrl: 'https://soroban-testnet.stellar.org',
});
const operator = await staking.getOperator('GCL7UUKY7EE3OL5ROR3V3PFPRONI7RBCJ5S5BRFF4SO5LBDUH3QEXBTY');
console.log(`Validator Active Stake: ${operator.stakedAmountXlm} XLM, Active: ${operator.isActive}`);
```

### 3. Validator Node CLI (`@agriflow/node-cli`)
Independent node operators can register, deposit collateral, and run reporting cycles autonomously:

```bash
# 1. Register a new validator node with 5,000 XLM collateral
agriflow-node register \
  --name "Kano-Basin-Validator-01" \
  --secret "SCXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX" \
  --stake 5000

# 2. Start autonomous reporting daemon with Prometheus metrics on port 9100
agriflow-node start \
  --interval 300 \
  --telemetry-port 9100 \
  --commodities MAIZE,WHEAT,COCOA \
  --regions NG_KANO,KE_RIFT
```

---

## 📈 Prometheus Telemetry & System Health

The oracle relayer daemon (`services/oracle-relayer`) provides native Prometheus exposition text and Kubernetes readiness probes:

- `GET /metrics`: Prometheus formatted counters, gauges, and histograms:
  - `agriflow_oracle_cycles_total`: Total reporting execution cycles completed.
  - `agriflow_oracle_submissions_successful_total`: Count of transactions confirmed on Stellar Testnet.
  - `agriflow_oracle_stake_collateral_xlm`: Active collateral staked across active validators.
  - `agriflow_oracle_latency_milliseconds`: End-to-end telemetry ingestion and Soroban RPC roundtrip latency.
- `GET /healthz`: Kubernetes liveness probe (HTTP 200).
- `GET /ready`: Soroban RPC connectivity readiness check.
- `GET /status`: Detailed JSON snapshot of active commodity feeds, prices, timestamps, and quorum status.

---

## 🧪 Comprehensive Verification & Test Suite

### 1. Soroban Smart Contract Unit Tests (Rust)
```bash
cargo test --manifest-path contracts/Cargo.toml --workspace --verbose
```
*Results: 21 passed across `agri-price-feed` (7 tests), `weather-risk-oracle` (7 tests), and `oracle-staking` (7 tests).*

### 2. Monorepo TypeScript & Integration Tests (Vitest)
```bash
pnpm test
```
*Results: 29 test files / 90 tests passed across SDK, types, relayer, and CLI (Node.js 20, as in CI).*

### 3. WASM Compilation & Full Monorepo Build
```bash
pnpm contracts:build
pnpm run build
```
*Results: 3 contract WASM artifacts built + 5 workspace packages/apps compiled cleanly.*

---

## 🤝 Contributing via Stellar Wave

This repository takes part in the [Drips Stellar Wave](https://www.drips.network/wave) program. Issues open for Wave contributors carry the [`Stellar Wave`](https://github.com/Stellar-AgriFlow/agriflow-oracle-network/issues?q=is%3Aissue+is%3Aopen+label%3A%22Stellar+Wave%22) label plus a `complexity:` label. Read [CONTRIBUTING.md](./CONTRIBUTING.md#-stellar-wave-contributors) for how assignment and review work before you request an issue.

---

## 📜 Governance, Standards & Ecosystem Security

- **Ecosystem Standard**: Conforms to Stellar SEP-0001 [`apps/oracle-dashboard/public/.well-known/stellar.toml`](./apps/oracle-dashboard/public/.well-known/stellar.toml)
- **Code of Conduct**: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- **Contributing Guidelines**: [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Security Policy**: [SECURITY.md](./SECURITY.md)
- **Changelog**: [CHANGELOG.md](./CHANGELOG.md)
- **License**: [Apache 2.0 License](./LICENSE)

Part of the **[Stellar-AgriFlow](https://github.com/Stellar-AgriFlow)** decentralized protocol ecosystem.
