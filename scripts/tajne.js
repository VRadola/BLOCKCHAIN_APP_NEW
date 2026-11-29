import { network } from "hardhat";

const { ethers } = await network.connect();
const token = await ethers.deployContract("KodNoneBodovi");
const adresa = await token.getAddress();

// Citamo sirovu memoriju ugovora, slot po slot
for (let slot = 0; slot < 8; slot++) {
  const vrijednost = await ethers.provider.getStorage(adresa, slot);
  console.log(`slot ${slot}: ${vrijednost}`);
}
