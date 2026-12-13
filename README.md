# Assignment 1 — Blockchain Foundations & Developer Environment

Code and examples for Modules 2–5 of the Blockchain Technologies 1 course.

## Project Files

- `blockchain-dev-env/package.json` — Node.js project configuration with `web3`, `ethers`, and `crypto-js`.
- `blockchain-dev-env/sha256-hash.js` — Computes SHA-256 using Node.js `crypto` and `crypto-js`, and demonstrates the 1-bit avalanche effect (`"Blockchain0"` vs `"Blockchain1"`).
- `blockchain-dev-env/account-states.json` — JSON examples of an Ethereum Externally Owned Account (EOA) and a Contract Account.
- `blockchain-dev-env/InefficientCounter.sol` — Example Solidity contract that reads and writes storage inside a loop.
- `blockchain-dev-env/OptimizedCounter.sol` — Gas-optimized version using `constant` and a local variable before writing to storage once.
- `blockchain-dev-env/decode-transaction.js` — Decodes a real Ethereum Mainnet ERC-20 `transfer` transaction (`0x553dcbbabc2cc6f463592b6e7c3b301e1058c9e575aaf390c096511899686aab`), calculates the gas fee, and parses the function selector and arguments.

## How to Run

1. Open the project folder and install dependencies:
   ```bash
   cd blockchain-dev-env
   npm install
   ```
2. Run the SHA-256 and 1-bit change script (Module 2):
   ```bash
   node sha256-hash.js
   ```
3. Run the Ethereum transaction decoder (Module 5):
   ```bash
   node decode-transaction.js
   ```
