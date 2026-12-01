import { network } from "hardhat";

// Adresa vec objavljenog tokena (iz ispisa deploy.js)
const ADRESA_TOKENA = process.env.ADRESA_TOKENA ?? "0xB3689cC9Ec5A5b660Dc0586aE5FB3438f3Bb636A";

const { ethers, networkName } = await network.connect();
const [vlasnik] = await ethers.getSigners();
console.log("Mreza:", networkName, "| racun:", vlasnik.address);

// getContractAt se ne objavljuje ponovno, nego se spaja na postojeci ugovor
const token = await ethers.getContractAt("KodNoneBodovi", ADRESA_TOKENA);

// Sepolija naplacuje upis novog stanja puno skuplje od lokalnog cvora:
// ovaj poziv lokalno trosi 48 369, a na Sepoliji 130 389 gasa.
// Cvor procijeni potreban gas, a mi dodamo 20 % rezerve (placa se samo potroseno).
const procjena = await token.postaviAdministratora.estimateGas(vlasnik.address, true);
console.log("Procjena gasa:", procjena.toString());
const tx = await token.postaviAdministratora(vlasnik.address, true, { gasLimit: procjena * 12n / 10n });
console.log("Transakcija:", tx.hash);
const potvrda = await tx.wait();

// Citamo u bloku potvrde, jer javni RPC moze odgovoriti s cvora koji jos nije vidio taj blok
console.log("Je administrator:", await token.jeAdministrator(vlasnik.address, { blockTag: potvrda.blockNumber }));
