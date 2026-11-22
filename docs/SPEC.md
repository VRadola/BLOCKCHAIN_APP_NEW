# Specifikacija

Token **Kod none bodovi (KNB)** je program vjernosti kafića "Kod none". Gost za kupnju dobiva bodove, a skupljene bodove troši na nagrade (npr. besplatna kava). Ugovor: `contracts/KodNoneBodovi.sol`, sučelje: `contracts/IKodNoneBodovi.sol`.

## Korisnici i uloge
- **Vlasnik** – račun koji je objavio ugovor (vlasnik kafića). Postavlja i miče administratore.
- **Administrator** – osoblje kafića (konobar, blagajna). Dodjeljuje bodove gostima.
- **Gost** – bilo koji račun. Prima bodove i troši svoje bodove na nagrade.

## Funkcije ugovora
| Funkcija | Što radi |
| --- | --- |
| `postaviAdministratora(racun, aktivan)` | Dodaje (`true`) ili miče (`false`) administratora; emitira `AdministratorPostavljen` |
| `dodijeliBodove(gost, iznos, razlog)` | Stvara (mint) 1–50 bodova gostu; emitira `BodoviDodijeljeni` |
| `iskoristiBodove(iznos, nagrada)` | Gost spaljuje (burn) svoje bodove za nagradu; emitira `BodoviIskoristeni` |
| `jeAdministrator(racun)` | Vraća je li račun administrator (čitanje, bez gasa) |
| `balanceOf`, `totalSupply`, `decimals` | Standardne ERC-20 funkcije; `decimals` je 0 jer su bodovi cijeli brojevi |

## Tko smije što
| Radnja | Vlasnik | Administrator | Gost |
| --- | --- | --- | --- |
| Postaviti / maknuti administratora | da | ne | ne |
| Dodijeliti bodove | samo ako je i administrator | da | ne |
| Iskoristiti vlastite bodove | da | da | da |
| Prenijeti bodove drugom računu | ne | ne | ne |

Bodovi nisu prenosivi: `transfer` i `transferFrom` uvijek padaju, kako se bodovi ne bi preprodavali.

## Što se NE sprema na blockchain
- Ime, e-mail, broj mobitela ili bilo koji osobni podatak gosta – na lancu je samo adresa novčanika.
- Detalji narudžbe i cijene – `razlog` je kratak opis (npr. "Kava"), ne račun.
- Popis nagrada i njihova cijena u bodovima – vodi ih kafić izvan lanca (frontend).
- Privatni ključevi – nikad.

## Kriteriji prihvaćanja
| Oznaka | Kriterij | Test |
| --- | --- | --- |
| K1 | Administrator dodijeli gostu 10 bodova → saldo gosta je 10 | `K1: dodjela 10 bodova daje saldo 10` |
| K2 | Dodjela emitira `BodoviDodijeljeni(gost, iznos, razlog)` | `K2: dodjela emitira BodoviDodijeljeni` |
| K3 | Dodjela 51 boda pada s porukom "Iznos mora biti od 1 do 50" | `K3: iznos 51 pada` |
| K4 | Dodjela 0 bodova pada s porukom "Iznos mora biti od 1 do 50" | `K4: iznos 0 pada` |
| K5 | Dodjela točno 50 bodova (gornja granica) prolazi | `K5: iznos 50 prolazi` |
| K6 | Račun koji nije administrator ne može dodijeliti bodove ("Nisi administrator") | `K6: gost ne moze dodijeliti bodove` |
| K7 | Samo vlasnik može postaviti administratora (`OwnableUnauthorizedAccount`) | `K7: samo vlasnik postavlja administratora` |
| K8 | Postavljanje administratora emitira `AdministratorPostavljen`, a maknuti administrator više ne može dodijeliti bodove | `K8: maknuti administrator ne moze dodijeliti bodove` |
| K9 | Gost s 20 bodova iskoristi 15 → saldo 5, ukupna količina smanjena za 15, emitira `BodoviIskoristeni` | `K9: iskoristavanje smanjuje saldo i emitira BodoviIskoristeni` |
| K10 | Iskorištavanje više bodova nego što gost ima pada ("Nedovoljno bodova") | `K10: iskoristavanje vise od salda pada` |
| K11 | Iskorištavanje 0 bodova pada ("Iznos mora biti veci od 0") | `K11: iskoristavanje 0 bodova pada` |
| K12 | Prijenos bodova drugom računu pada ("Bodovi nisu prenosivi") | `K12: transfer bodova pada` |
| K13 | Dodjela na nultu adresu pada ("Neispravna adresa") | `K13: dodjela na nultu adresu pada` |
| K14 | Token ima 0 decimala, naziv "Kod none bodovi" i simbol "KNB" | `K14: naziv, simbol i 0 decimala` |
