const { expect } = require("chai");
const hre = require("hardhat");

describe("Test Contract", function () {
  it("Should return the correct message", async function () {
    // Deploy the contract using viem (Hardhat v3 way)
    const test = await hre.viem.deployContract("Test");
    
    // Call the getMessage function
    const message = await test.read.getMessage();
    
    // Check if it matches
    expect(message).to.equal("Exam Ready!");
  });

  it("Should have the correct initial message", async function () {
    // Deploy the contract
    const test = await hre.viem.deployContract("Test");
    
    // Read the public message variable
    const message = await test.read.message();
    
    // Verify
    expect(message).to.equal("Exam Ready!");
  });
});