// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

contract OptimizedCounter {
    uint256 public total;
    // Constant is embedded in bytecode, avoiding expensive storage reads.
    uint256 public constant STEP = 10;

    function addSteps() public {
        // Local variable lives in temporary memory, not persistent blockchain storage.
        uint256 tempTotal = total;

        for (uint256 i = 0; i < 10; i++) {
            tempTotal = tempTotal + STEP;
        }

        // Write to blockchain storage only once after the loop finishes.
        total = tempTotal;
    }
}
