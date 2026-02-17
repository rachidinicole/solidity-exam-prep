const { expect } = require("chai");
const { describe, it } = require("node:test");
const hre = require("hardhat");

describe("Test Contract", () => {
  it("should return the correct message", async () => {
    // Deploy using viem
    const test = await hre.viem.deployContract("Test");
    
    // Call the getMessage function
    const message = await test.read.getMessage();
    
    expect(message).to.equal("Exam Ready!");
  });

  it("should have the correct initial message", async () => {
    const test = await hre.viem.deployContract("Test");
    
    // Read the public message variable
    const message = await test.read.message();
    
    expect(message).to.equal("Exam Ready!");
  });
});