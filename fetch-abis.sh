#!/bin/bash

# Script to fetch ABIs from Basescan
# Note: You may need to manually download ABIs from https://basescan.org if this doesn't work

CONTRACTS=(
  "Voter:0x16613524e02ad97eDfeF371bC883F2F5d6C480A5"
  "GaugeController:0x16613524e02ad97eDfeF371bC883F2F5d6C480A5"
  "GaugeFactory:0x35f35cA5B132CaDf2916BaB57639128eAC5bbcb5"
)

mkdir -p abis

echo "To fetch ABIs:"
echo "1. Visit https://basescan.org"
echo "2. Search for each contract address"
echo "3. Go to the 'Contract' tab"
echo "4. Scroll down to 'Contract ABI' section"
echo "5. Copy the JSON and save to abis/<ContractName>.json"
echo ""
echo "Contracts to fetch:"
for contract in "${CONTRACTS[@]}"; do
  IFS=':' read -r name address <<< "$contract"
  echo "  - $name: $address -> abis/${name}.json"
done

