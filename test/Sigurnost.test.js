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
});
