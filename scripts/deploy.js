import { network } from "hardhat";

const { ethers } = await network.connect();
const [vlasnik] = await ethers.getSigners();

const token = await ethers.deployContract("KodNoneBodovi");
await token.waitForDeployment();
await (await token.postaviAdministratora(vlasnik.address, true)).wait();

console.log("Token objavljen na adresi:", await token.getAddress());
console.log("Administrator:", vlasnik.address);
