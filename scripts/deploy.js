import { network } from "hardhat";

const { ethers, networkName } = await network.connect();
const [vlasnik] = await ethers.getSigners();

// 1. Koja mreza i koji racun - provjeri prije nego sto se nesto potrosi
console.log("Mreza:", networkName, "| racun:", vlasnik.address);
console.log("Saldo:", ethers.formatEther(await ethers.provider.getBalance(vlasnik.address)), "ETH");

// 2. Objava ugovora
const token = await ethers.deployContract("KodNoneBodovi");
console.log("Transakcija objave:", token.deploymentTransaction().hash);
await token.waitForDeployment();
const adresa = await token.getAddress();
console.log("Token objavljen na adresi:", adresa);

// Javni RPC je vise cvorova iza jedne adrese. Odmah nakon objave neki jos ne vide
// ugovor i daju premalu procjenu gasa, pa na Sepoliji cekamo jos 2 bloka (3 potvrde).
// Lokalni cvor stvara blok samo kad stigne transakcija, pa tamo ne cekamo.
if (networkName !== "localhost" && networkName !== "default") {
  console.log("Cekam jos 2 bloka...");
  await token.deploymentTransaction().wait(3);
}

// 3. Vlasnik postaje i administrator (da moze dodijeliti bodove).
// Procjena cvora + 20 % rezerve; na Sepoliji ovaj poziv trosi oko 130 389 gasa.
const procjena = await token.postaviAdministratora.estimateGas(vlasnik.address, true);
console.log("Procjena gasa za administratora:", procjena.toString());
const tx = await token.postaviAdministratora(vlasnik.address, true, { gasLimit: procjena * 12n / 10n });
await tx.wait();
console.log("Postavljen administrator, transakcija:", tx.hash);

if (networkName === "sepolia") {
  console.log("Etherscan:", `https://sepolia.etherscan.io/address/${adresa}`);
}
