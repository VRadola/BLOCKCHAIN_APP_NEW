import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("KodNoneBodovi", function () {
  let token, vlasnik, admin, gost, drugiGost;

  beforeEach(async function () {
    // Svaki test dobije svjeze objavljen ugovor i cetiri racuna
    [vlasnik, admin, gost, drugiGost] = await ethers.getSigners();
    token = await ethers.deployContract("KodNoneBodovi");
    await token.postaviAdministratora(admin.address, true);
  });

  it("K1: dodjela 10 bodova daje saldo 10", async function () {
    await token.connect(admin).dodijeliBodove(gost.address, 10, "Kava");
    expect(await token.balanceOf(gost.address)).to.equal(10n);
  });

  it("K2: dodjela emitira BodoviDodijeljeni", async function () {
    await expect(token.connect(admin).dodijeliBodove(gost.address, 5, "Kremsnita"))
      .to.emit(token, "BodoviDodijeljeni")
      .withArgs(gost.address, 5, "Kremsnita");
  });

  it("K3: iznos 51 pada", async function () {
    await expect(token.connect(admin).dodijeliBodove(gost.address, 51, "x"))
      .to.be.revertedWith("Iznos mora biti od 1 do 50");
  });

  it("K4: iznos 0 pada", async function () {
    await expect(token.connect(admin).dodijeliBodove(gost.address, 0, "x"))
      .to.be.revertedWith("Iznos mora biti od 1 do 50");
  });

  it("K5: iznos 50 prolazi", async function () {
    await token.connect(admin).dodijeliBodove(gost.address, 50, "Rodjendan");
    expect(await token.balanceOf(gost.address)).to.equal(50n);
  });

  it("K6: gost ne moze dodijeliti bodove", async function () {
    await expect(token.connect(gost).dodijeliBodove(gost.address, 10, "x"))
      .to.be.revertedWith("Nisi administrator");
  });

  it("K7: samo vlasnik postavlja administratora", async function () {
    await expect(token.connect(admin).postaviAdministratora(gost.address, true))
      .to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount")
      .withArgs(admin.address);
  });

  it("K8: maknuti administrator ne moze dodijeliti bodove", async function () {
    await expect(token.postaviAdministratora(admin.address, false))
      .to.emit(token, "AdministratorPostavljen")
      .withArgs(admin.address, false);
    expect(await token.jeAdministrator(admin.address)).to.equal(false);
    await expect(token.connect(admin).dodijeliBodove(gost.address, 10, "x"))
      .to.be.revertedWith("Nisi administrator");
  });

  it("K9: iskoristavanje smanjuje saldo i emitira BodoviIskoristeni", async function () {
    await token.connect(admin).dodijeliBodove(gost.address, 20, "Kava");
    await expect(token.connect(gost).iskoristiBodove(15, "Besplatni flat white"))
      .to.emit(token, "BodoviIskoristeni")
      .withArgs(gost.address, 15, "Besplatni flat white");
    expect(await token.balanceOf(gost.address)).to.equal(5n);
    expect(await token.totalSupply()).to.equal(5n);
  });

  it("K10: iskoristavanje vise od salda pada", async function () {
    await token.connect(admin).dodijeliBodove(gost.address, 10, "Kava");
    await expect(token.connect(gost).iskoristiBodove(11, "x"))
      .to.be.revertedWith("Nedovoljno bodova");
  });

  it("K11: iskoristavanje 0 bodova pada", async function () {
    await expect(token.connect(gost).iskoristiBodove(0, "x"))
      .to.be.revertedWith("Iznos mora biti veci od 0");
  });

  it("K12: transfer bodova pada", async function () {
    await token.connect(admin).dodijeliBodove(gost.address, 10, "Kava");
    await expect(token.connect(gost).transfer(drugiGost.address, 5))
      .to.be.revertedWith("Bodovi nisu prenosivi");
    expect(await token.balanceOf(gost.address)).to.equal(10n);
  });

  it("K13: dodjela na nultu adresu pada", async function () {
    await expect(token.connect(admin).dodijeliBodove(ethers.ZeroAddress, 10, "x"))
      .to.be.revertedWith("Neispravna adresa");
  });

  it("K14: naziv, simbol i 0 decimala", async function () {
    expect(await token.name()).to.equal("Kod none bodovi");
    expect(await token.symbol()).to.equal("KNB");
    expect(await token.decimals()).to.equal(0n);
  });
});
