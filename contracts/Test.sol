// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Test {
    string public message = "Exam Ready!";
    
    function getMessage() public view returns (string memory) {
        return message;
    }
}