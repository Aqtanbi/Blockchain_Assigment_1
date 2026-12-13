const { ethers } = require("ethers");

// Replace these values with any transaction copied from Etherscan.
const tx = {
  hash: "0x553dcbbabc2cc6f463592b6e7c3b301e1058c9e575aaf390c096511899686aab",
  blockNumber: 26600596,
  from: "0x16c794Fc2FB8e5899c3A5AA7F584C3dcdB86C41F",
  to: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
  nonce: 26103,
  gasLimit: 64043n,
  gasUsed: 63209n,
  gasPriceWei: 4946404177n,
  valueWei: 0n,
  data: "0xa9059cbb000000000000000000000000c97efa512f47684a77d92f0e6f59367bd707664900000000000000000000000000000000000000000000000000000000027568fd"
};

const abi = ["function transfer(address _to, uint256 _value)"];
const contractInterface = new ethers.Interface(abi);
const decoded = contractInterface.parseTransaction({ data: tx.data });

const txFeeWei = tx.gasUsed * tx.gasPriceWei;

console.log("=== Ethereum Transaction Fields ===");
console.log("Tx Hash:           ", tx.hash);
console.log("Block Number:      ", tx.blockNumber);
console.log("From:              ", tx.from);
console.log("To (Contract):     ", tx.to);
console.log("Nonce:             ", tx.nonce);
console.log("Value (ETH):       ", ethers.formatEther(tx.valueWei));
console.log("Gas Limit:         ", tx.gasLimit.toString());
console.log("Gas Used:          ", tx.gasUsed.toString());
console.log("Gas Price (Gwei):  ", ethers.formatUnits(tx.gasPriceWei, "gwei"));
console.log("Total Fee (ETH):   ", ethers.formatEther(txFeeWei));

console.log("\n=== Decoded Input Data ===");
// First 4 bytes (10 chars with "0x") identify the function being called.
console.log("Function Selector: ", tx.data.slice(0, 10));
console.log("Function Name:     ", decoded.name);
console.log("Argument _to:      ", decoded.args[0]);
console.log("Argument _value:   ", decoded.args[1].toString());
