const crypto = require("crypto");
const CryptoJS = require("crypto-js");

function sha256Node(text) {
  return crypto.createHash("sha256").update(text, "utf8").digest("hex");
}

function sha256CryptoJS(text) {
  return CryptoJS.SHA256(text).toString(CryptoJS.enc.Hex);
}

function countDifferentBits(hexA, hexB) {
  const bufA = Buffer.from(hexA, "hex");
  const bufB = Buffer.from(hexB, "hex");
  let diffBits = 0;

  for (let i = 0; i < bufA.length; i++) {
    let xor = bufA[i] ^ bufB[i];
    while (xor > 0) {
      diffBits += xor & 1;
      xor >>= 1;
    }
  }
  return diffBits;
}

const input1 = "Blockchain0";
// '0' (0x30 = 00110000) and '1' (0x31 = 00110001) differ by exactly 1 bit.
const input2 = "Blockchain1";

const hashNode = sha256Node(input1);
const hashCryptoJS = sha256CryptoJS(input1);

console.log("=== 1 & 2. SHA-256 Comparison ===");
console.log("Input:            ", input1);
console.log("Node.js crypto:   ", hashNode);
console.log("crypto-js:        ", hashCryptoJS);
console.log("Hashes identical: ", hashNode === hashCryptoJS);

const hashModified = sha256Node(input2);
const changedBits = countDifferentBits(hashNode, hashModified);

console.log("\n=== 3. Avalanche Effect (1-bit change) ===");
console.log("Original input:   ", input1, "->", hashNode);
console.log("Modified input:   ", input2, "->", hashModified);
console.log(`Changed bits:      ${changedBits} out of 256 (${((changedBits / 256) * 100).toFixed(1)}%)`);
