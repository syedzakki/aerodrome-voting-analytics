# Quick Start Guide

Get your Aerodrome voting indexer up and running in minutes.

## Prerequisites Check

```bash
node --version  # Should be v22+
pnpm --version  # Should be v8+
docker --version  # Required for local dev
```

## Step-by-Step Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment

```bash
cp env.example .env
```

Edit `.env` and set:
- `BASE_RPC_URL`: Your Base mainnet RPC endpoint
- `HYPERSYNC_URL`: HyperSync endpoint (default: `https://base.hypersync.xyz`)
- `ENVIO_API_TOKEN`: Get from [app.envio.dev](https://app.envio.dev) (required from Nov 3, 2025)
- Contract addresses (defaults provided, verify they're correct)

### 3. Add Contract ABIs

Before running codegen, you need to add the contract ABIs:

1. Create `abis/` directory:
```bash
mkdir -p abis
```

2. Download ABIs from Basescan or Aerodrome repository:
   - `abis/Voter.json`
   - `abis/GaugeController.json`
   - `abis/GaugeFactory.json`
   - `abis/Bribe.json` (if separate contracts)

3. Place JSON ABI files in the `abis/` directory

### 4. Generate Code

```bash
pnpm codegen
```

This generates TypeScript types from your schema and ABIs.

### 5. Start Local Development

```bash
pnpm dev
```

This will:
- Start Docker containers (Hasura, Postgres)
- Begin indexing from start_block
- Provide GraphQL endpoint at `http://localhost:8080/v1/graphql`

### 6. Access Hasura Console

Open `http://localhost:8080/console` to:
- View your schema
- Test GraphQL queries
- Explore indexed data

## First Query

Try this query in Hasura Console:

```graphql
query {
  gauges(first: 5) {
    id
    address
    totalWeight
    votes(first: 3) {
      weight
      user {
        address
      }
    }
  }
}
```

## Next Steps

- Review `README.md` for detailed GraphQL query examples
- Check `ABIS.md` for ABI requirements
- Adjust `start_block` in `config.yaml` if you don't need full history
- Monitor indexing progress in the terminal

## Troubleshooting

**"Cannot find module" errors:**
- Run `pnpm codegen` again
- Ensure ABIs are in `abis/` directory

**Indexer not starting:**
- Check Docker is running
- Verify `.env` file exists and has all variables
- Check contract addresses are correct

**No events being indexed:**
- Verify event signatures match actual contract ABIs
- Check `start_block` is before contract deployment
- Review terminal logs for errors

## Production Deployment

When ready to deploy:

```bash
pnpm envio deploy
```

Follow the prompts to deploy to Envio's hosted service.

