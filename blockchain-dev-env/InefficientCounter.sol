// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

contract InefficientCounter {
    uint256 public total;
    // Stored on-chain even though it never changes (costs a storage read each time).
    uint256 public step = 10;

    function addSteps() public {
        // Updates the state variable in storage on every iteration instead of once.
        for (uint256 i = 0; i < 10; i++) {
            total = total + step;
        }
    }
}
