# OEE Quick Check Agent

An [OpenShopFloor](https://github.com/BavarianAnalyst/openshopfloor) agent that fetches the latest OEE data and provides a brief analysis.

## What it does

A lightweight single-agent that pulls current OEE metrics and returns a concise summary — ideal for quick status checks and dashboards.

## Usage

Deploy via the OpenShopFloor Marketplace or run locally:

```yaml
name: OEE Quick Check
entry: src/main.ts
timeout: 60
```

## License

AGPL-3.0 — see [LICENSE](LICENSE)
