// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Sucelje programa vjernosti kafica "Kod none"
interface IKodNoneBodovi {
    event AdministratorPostavljen(address indexed racun, bool aktivan);
    event BodoviDodijeljeni(address indexed gost, uint256 iznos, string razlog);
    event BodoviIskoristeni(address indexed gost, uint256 iznos, string nagrada);

    /// Vlasnik dodaje ili mice administratora (osoblje kafica).
    function postaviAdministratora(address racun, bool aktivan) external;

    /// Administrator dodjeljuje gostu od 1 do 50 bodova, npr. za kupljenu kavu.
    function dodijeliBodove(address gost, uint256 iznos, string calldata razlog) external;

    /// Gost trosi svoje bodove na nagradu (bodovi se spaljuju).
    function iskoristiBodove(uint256 iznos, string calldata nagrada) external;

    function jeAdministrator(address racun) external view returns (bool);
}
