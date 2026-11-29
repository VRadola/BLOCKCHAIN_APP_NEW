// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./IKodNoneBodovi.sol";

/// @title Kod none bodovi (KNB) - bodovi vjernosti gostiju kafica
/// @notice Bodovi su cijeli brojevi (0 decimala) i nisu prenosivi izmedju gostiju:
///         mogu se samo dodijeliti (mint) i iskoristiti (burn).
contract KodNoneBodovi is ERC20, Ownable, IKodNoneBodovi {
    uint256 public constant MAX_DODJELA = 50;

    mapping(address => bool) private administratori;

    constructor() ERC20("Kod none bodovi", "KNB") Ownable(msg.sender) {}

    modifier samoAdministrator() {
        require(administratori[msg.sender], "Nisi administrator");
        _;
    }

    function decimals() public pure override returns (uint8) {
        return 0;
    }

    function postaviAdministratora(address racun, bool aktivan) external override onlyOwner {
        require(racun != address(0), "Neispravna adresa");
        administratori[racun] = aktivan;
        emit AdministratorPostavljen(racun, aktivan);
    }

    function dodijeliBodove(address gost, uint256 iznos, string calldata razlog)
        external
        override
        samoAdministrator
    {
        require(gost != address(0), "Neispravna adresa");
        require(iznos >= 1 && iznos <= MAX_DODJELA, "Iznos mora biti od 1 do 50");
        _mint(gost, iznos);
        emit BodoviDodijeljeni(gost, iznos, razlog);
    }

    function iskoristiBodove(uint256 iznos, string calldata nagrada) external override {
        require(iznos > 0, "Iznos mora biti veci od 0");
        require(balanceOf(msg.sender) >= iznos, "Nedovoljno bodova");
        _burn(msg.sender, iznos);
        emit BodoviIskoristeni(msg.sender, iznos, nagrada);
    }

    function jeAdministrator(address racun) external view override returns (bool) {
        return administratori[racun];
    }

    // Odricanje od vlasnistva bi zauvijek onemogucilo micanje administratora (S1).
    function renounceOwnership() public pure override {
        revert("Odricanje nije dopusteno");
    }

    // Dopusteni su samo mint (from = 0) i burn (to = 0); obican transfer pada.
    function _update(address from, address to, uint256 value) internal override {
        require(from == address(0) || to == address(0), "Bodovi nisu prenosivi");
        super._update(from, to, value);
    }
}
