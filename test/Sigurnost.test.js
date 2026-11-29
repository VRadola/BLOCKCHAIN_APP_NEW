import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("Sigurnost", function () {
  let token, vlasnik, konobar, gost, napadac;

  beforeEach(async function () {
    [vlasnik, konobar, gost, napadac] = await ethers.getSigners();
    token = await ethers.deployContract("KodNoneBodovi");
    await token.postaviAdministratora(konobar.address, true);
  });

  it("S1: vlasnik se ne moze odreci vlasnistva pa kompromitirani administrator ostaje zauvijek", async function () {
    // Napad: vlasnik (greskom ili ukradenim kljucem) pozove renounceOwnership,
    // nakon cega nitko vise ne moze maknuti konobara.
    await expect(token.connect(vlasnik).renounceOwnership())
      .to.be.revertedWith("Odricanje nije dopusteno");
    expect(await token.owner()).to.equal(vlasnik.address);

    // Vlasnik i dalje moze maknuti administratora
    await token.connect(vlasnik).postaviAdministratora(konobar.address, false);
    expect(await token.jeAdministrator(konobar.address)).to.equal(false);
  });

  it("S2: napadac ne moze preuzeti bodove preko approve i transferFrom", async function () {
    await token.connect(konobar).dodijeliBodove(gost.address, 20, "Kava");
    // approve prolazi (N5), ali dozvola se ne moze iskoristiti
    await token.connect(gost).approve(napadac.address, 20);

    await expect(token.connect(napadac).transferFrom(gost.address, napadac.address, 20))
      .to.be.revertedWith("Bodovi nisu prenosivi");
    expect(await token.balanceOf(gost.address)).to.equal(20n);
    expect(await token.balanceOf(napadac.address)).to.equal(0n);
  });

  it("S3: napadac ne moze pozvati funkcije vlasnika", async function () {
    await expect(token.connect(napadac).transferOwnership(napadac.address))
      .to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount")
      .withArgs(napadac.address);
    await expect(token.connect(napadac).postaviAdministratora(napadac.address, true))
      .to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount")
      .withArgs(napadac.address);
    await expect(token.connect(napadac).renounceOwnership())
      .to.be.revertedWith("Odricanje nije dopusteno");

    expect(await token.owner()).to.equal(vlasnik.address);
    expect(await token.jeAdministrator(napadac.address)).to.equal(false);
  });
});
