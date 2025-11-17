# ABI Requirements

This document outlines the ABI requirements for the Aerodrome voting indexer.

## Required Contract ABIs

### 1. Voter Contract
The Voter contract should emit the following events:
- `Vote(address indexed voter, address indexed gauge, int256 weight)`
- `Abstain(address indexed voter, address indexed gauge, uint256 weight)` (optional)
- `Reset(address indexed voter, address indexed gauge)` (optional)
- `Attach(address indexed user, address indexed gauge)`
- `Detach(address indexed user, address indexed gauge)`
- `NotifyReward(address indexed gauge, address token, uint256 amount)` (optional, for bribe tracking)

### 2. GaugeController Contract
The GaugeController contract should emit:
- `AddGauge(address indexed gauge)`
- `VoteForGaugeWeights(address indexed voter, address indexed gauge, uint256 weight)`
- `SetGaugeWeight(address indexed gauge, uint256 weight)`

### 3. GaugeFactory Contract
The GaugeFactory contract should emit:
- `GaugeCreated(address indexed gauge, address indexed pool)`

### 4. Bribe Contracts
Bribe contracts (may be per-gauge) should emit:
- `NotifyBribeDeposit(address indexed gauge, address indexed token, uint256 amount, address indexed depositor)`
- `ClaimBribe(address indexed gauge, address indexed token, uint256 amount, address indexed claimer)`

## Obtaining ABIs

1. **From Block Explorer**: If contracts are verified on Basescan, you can download ABIs directly
2. **From Contract Repository**: Check Aerodrome's GitHub repository
3. **From Contract Deployment**: Use tools like `cast` or `ethers` to fetch ABIs from deployed contracts

## Adding ABIs to Envio

1. Create an `abis/` directory in your project root
2. Place ABI JSON files for each contract:
   - `abis/Voter.json`
   - `abis/GaugeController.json`
   - `abis/GaugeFactory.json`
   - `abis/Bribe.json`

3. Envio will automatically detect and use these ABIs during code generation

## Note on Event Signatures

The actual event signatures may differ from the examples above. Always verify:
- Event names match exactly
- Parameter types match (address vs address indexed, uint256 vs int256, etc.)
- Parameter order is correct

You can verify event signatures using:
```bash
cast sig-event "Vote(address,address,int256)"
```

## Updating After Contract Changes

If contracts are upgraded or events change:
1. Update the ABI files
2. Run `pnpm envio codegen` to regenerate types
3. Update event handlers if parameter structures changed
4. Test thoroughly before redeploying

