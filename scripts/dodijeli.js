import { network } from "hardhat";

// Adresa tokena (iz ispisa deploy.js) i adresa gosta koji dobiva bodove (racun vito)
const ADRESA_TOKENA = process.env.ADRESA_TOKENA ?? "0xB3689cC9Ec5A5b660Dc0586aE5FB3438f3Bb636A";
const ADRESA_CLANA = "0xCd2c0156fd0D78EED4938304A5C4249c1d4ED8a1";

const { ethers, networkName } = await network.connect();
const [admin] = await ethers.getSigners();
console.log("Mreza:", networkName, "| racun:", admin.address);

// getContractAt se spaja na postojeci ugovor, ne objavljuje novi
const token = await ethers.getContractAt("KodNoneBodovi", ADRESA_TOKENA);

// Dodjela mijenja stanje -> transakcija, trosi gas.
// Cvor procijeni potreban gas, a mi dodamo 20 % rezerve (placa se samo potroseno).
// Na Sepoliji ova dodjela trosi oko 247 896 gasa, lokalno puno manje.
const procjena = await token.dodijeliBodove.estimateGas(ADRESA_CLANA, 10, "Prva dodjela");
console.log("Procjena gasa:", procjena.toString());
const tx = await token.dodijeliBodove(ADRESA_CLANA, 10, "Prva dodjela", { gasLimit: procjena * 12n / 10n });
console.log("Transakcija dodjele:", tx.hash);
const potvrda = await tx.wait();

// Citanje salda je besplatno (bez gasa). Citamo u bloku potvrde, jer javni RPC
// moze odgovoriti s cvora koji jos nije vidio taj blok.
const saldo = await token.balanceOf(ADRESA_CLANA, { blockTag: potvrda.blockNumber });
console.log("Saldo clana:", saldo.toString());
