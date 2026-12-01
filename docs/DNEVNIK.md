# AI dnevnik

## T1 — Postavljanje projekta (19.10.2026.)
- Cilj termina: Upoznavanje sa radom AI
- Najkorisniji prompt (kopiran u cijelosti):
Stranica s više sekcija u Vue. Kafić ima modernu toplu i ugodnu atmosferu i stil. Nemam slika, radno vrijeme je svaki dan od 7 do 20. Možeš izmisliti placeholder za sada pazi da aplikacija mora biti blockchain ali ne implementiramo wallet ali biti će u budućnosti
- Što je AI napravio dobro: Pitao me stvari vezane za kafić poput sitla i atmosfere u kafiću
- Što je AI napravio drugačije nego što sam očekivao: Napravio je meni za kafić i postavio cijene a nije me pitao
- Što sam dodao u AGENTS.md: Dodao sam naziv, zajednicu i opis
- Provjera: Provjerio sam stranicu u pregledniku i izrađeno
- Commit:
94ae97e

## T2 — MetaMask wallet integracija (26.10.2026.)
- Cilj termina: Implementirati spajanje MetaMask walleta i slanje ETH-a kolegi na Sepolia test mreži (connect, prikaz adrese/stanja, slanje, status transakcije s Etherscan linkom).
- Najkorisniji prompt (kopiran u cijelosti):
Napravi mi skriptu za slanje etheriuma kolegi preko MetaMask walleta na sepolia test mreži. Možeš dodati i nekakav mini frontend vezan za to. Ako imas još neka pitanja pitaj me prije nego počneš sa izradom
- Što je AI napravio dobro: Prije pisanja koda postavio pitanja (treba li i ERC20, kako se unose adresa/iznos, treba li status transakcije). Kasnije, kad je trebalo prebaciti kod u Vue projekt, sam je pogledao AGENTS.md i pitao smije li dodati ethers.js kao novu biblioteku (umjesto da je samo doda) i gdje točno treba stajati gumb za wallet u sučelju.
- Što je AI napravio drugačije nego što sam očekivao: Prvo je napravio samostalnu HTML demo stranicu za pregled izgleda (uklopljenu u boje i fontove kafića), i tek nakon što sam odobrio izgled i pristup bez nove biblioteke, prešao na stvarnu Vue integraciju (stores/loyalty.js, novi WalletModal.vue, izmjena AppHeader.vue).
- Što sam dodao u AGENTS.md: (nisam ovaj put — AI je primijetio da postoji nedovršen merge marker u AGENTS.md, to još treba riješiti)
- Provjera: Pokrenuo npm run dev, testirao "Dodaj wallet" gumb u headeru, spojio MetaMask na Sepolia mreži, poslao test ETH — transakcija potvrđena i vidljiva na Sepolia Etherscanu.
- Commit:
09c4ff7

## T3 — Token u Remixu
- Nisam prisustvovao terminu, pa token iz Remixa nemam. Token je napravljen od nule u T4.

## T4 — Hardhat, testovi i lokalna mreža (16.11.2026.)
- Cilj termina: Prebaciti token u Hardhat, napisati automatizirane testove za svaki kriterij iz docs/SPEC.md, napraviti mutacijsku provjeru i objaviti token na lokalnoj mreži.
- Najkorisniji prompt (kopiran u cijelosti):
Napiši novi token za blockchain aplikaciju Kafić kod none uz PDF upute sa predavanja
- Što je AI napravio dobro: Prije pisanja koda pročitao je uputu za vježbu i stanje projekta, primijetio da nemam token ni kriterije u SPEC.md i ponudio izbor (zalijepiti token iz Remixa ili napisati novi). Testove je napisao u Hardhat 3 sintaksi (JavaScript, ESM, network.connect()), a ne u Hardhat 2.
- Što je AI napravio drugačije nego što sam očekivao: Sam je odabrao kriterije K1–K14 i napisao ugovor, testove i deploy skriptu u jednom potezu, umjesto da mi prvo pokaže kriterije na potvrdu.
- Što sam dodao u AGENTS.md: Maknut nedovršeni merge marker (iz T2), "TypeScript" zamijenjen s "JavaScript, ESM, network.connect()", dodana lokalna Hardhat mreža i prva greška AI-ja.
- Provjera: npx hardhat build bez grešaka i upozorenja, npx hardhat test → 14 passing, objava na npx hardhat node (vidi niže).
- Commit:
5ebf84b (E4: Hardhat projekt), 96d27d3 (E4: testovi tokena), 1bc7722 (E4: skripta za objavu)

## T6 — Objava na Sepoliji (01.12.2026.)
- Cilj termina: Objaviti token KNB na javnu testnu mrežu Sepolia s ključem u Hardhat keystoreu, dodijeliti prve bodove, pročitati transakcije na Etherscanu i verificirati izvorni kod.
- Najkorisniji prompt (kopiran u cijelosti):
Treba objaviti token na testnu mrežu na način kao u pdf-u, polako i uz objašnjenje svakog koraka.
- Što je AI napravio dobro: Prije svakog koraka objasnio što radi i čekao potvrdu; sve što traži privatni ključ ili lozinku keystorea dao je meni da pokrenem. Kad je transakcija pala, pročitao je stanje izravno s lanca i našao pravi uzrok (premalen gas limit, skuplji upis stanja na Sepoliji) umjesto da ponovno objavljuje ugovor. Prije commita provjerio je da u repozitoriju i povijesti nema privatnog ključa.
- Što je AI napravio drugačije nego što sam očekivao: Dva puta je pogodio gasLimit (100 000, pa 200 000) umjesto da prvo izmjeri, pa su transakcije ostale bez gasa; tek treći put je prešao na procjenu čvora + 20 %. Napravio je i dodatnu skriptu postaviAdmina.js jer deploy.js uvijek objavljuje novi ugovor.
- Što sam dodao u AGENTS.md: Grešku AI-ja iz T6 (pogađanje gasLimita umjesto procjene čvora uz rezervu).
- Provjera: README s adresom i poveznicama, Etherscan (Success, blok, gas, događaji), Blockscout (verified, balanceOf(vito) = 10), npx hardhat test → 17 passing.
- Commit:
12f0f8c (E6: objava na Sepoliji), 36fc6e4 (E6: verifikacija i README)

## Vježba 4: testovi
- Prompt: Napiši novi token (program vjernosti "Kod none") — AI je napisao sučelje IKodNoneBodovi, ugovor KodNoneBodovi (ERC-20, 0 decimala, neprenosivi bodovi), kriterije K1–K14 u docs/SPEC.md i testove u test/KodNoneBodovi.test.js
- Testova: 14, prolazi: 14
- Greška AI-ja koju sam uočio: Nije mi prikazao kriterije koje će koristiti, već ih je sam odabrao (a AGENTS.md traži plan i potvrdu prije koda)
- Mutacijska provjera: maknuo sam require "Iznos mora biti od 1 do 50" u dodijeliBodove, pali su testovi "K3: iznos 51 pada" i "K4: iznos 0 pada"; nakon vraćanja require-a opet prolazi svih 14

## Vježba 4: objava na lokalnoj mreži
- Adresa ugovora / hash transakcije / blok / gas:
    - Objava KodNoneBodovi: adresa 0x5fbdb2315678afecb367f032d93f642f64180aa3, transakcija 0x918e313128c8d5547370741191f3130afbd05329a953f1ae151587668cc89881, Block #1, gas 1 661 883
    - postaviAdministratora: transakcija 0x6968dcf73d38df5841cc064479158ead697d357c163f64c2190b5a23afcfb194, Block #2, gas 48 369
    - Pošiljatelj obje transakcije: 0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266 (prvi testni račun Hardhat node-a)

- Zašto objava troši gas, a čitanje salda ne?
Objava zahtijeva promjenu stanja dok čitanje samo uzima podatke za prikaz

- Zašto je druga transakcija (postaviAdministratora) potrošila puno manje gasa od objave?
Objava sprema cijeli bytecode ugovora na lanac i izvršava konstruktor, a postaviAdministratora upisuje samo jednu vrijednost u mapping, pa troši puno manje gasa.

- Što bi se dogodilo s ugovorom da sad ugasim npx hardhat node?
Ugovor bi nestao, jer lokalni čvor drži lanac samo u memoriji; nakon ponovnog pokretanja kreće prazan lanac i ugovor treba ponovno objaviti


## Vježba 5: pregled koda i sigurnost
- Dio 1 (ručni pregled): docs/SIGURNOST.md, provjere P1–P10. Jedini problem: P10 (renounceOwnership).
- Dio 2 (AI pregledavač): AI je dao 6 nalaza (N1–N6); prihvaćen 1 (N1), odbijeno 5 s razlogom (tablica u docs/SIGURNOST.md).
- Usporedba s Dijelom 1: Ja i AI smo oboje našli problem s renounceOwnership (P10 = N1); approve i osobne podatke u razlog/nagrada primijetio sam već u P5 i P8, ali ih nisam smatrao problemom, a samo je AI spomenuo samododjelu bodova administratora, front-running micanja administratora i prijenos vlasništva u jednom koraku, koje sam odbio jer proizlaze iz povjerenja u osoblje ili traže novu funkcionalnost.
- Napadački test S1 na kodu prije popravka (commit 6656f02):
```
  Sigurnost
    1) S1: vlasnik se ne moze odreci vlasnistva pa kompromitirani administrator ostaje zauvijek

  14 passing
  1 failing

  AssertionError: Expected transaction to be reverted with reason 'Odricanje nije dopusteno', but it didn't revert
```
- Popravak (commit 1f3ac17): u KodNoneBodovi.sol preklopljen renounceOwnership() koji uvijek pada s "Odricanje nije dopusteno". Nakon popravka: npx hardhat test → 17 passing (K1–K14, S1–S3). Stari testovi iz Vježbe 4 nisu se morali mijenjati.
- Zaštitni testovi: S2 (approve + transferFrom pada s "Bodovi nisu prenosivi"), S3 (napadač ne može pozvati transferOwnership, postaviAdministratora ni renounceOwnership).

## Vježba 5: na blockchainu nema tajni
- Ispis npx hardhat run scripts/tajne.js:
```
slot 0: 0x0000000000000000000000000000000000000000000000000000000000000000
slot 1: 0x0000000000000000000000000000000000000000000000000000000000000000
slot 2: 0x0000000000000000000000000000000000000000000000000000000000000000
slot 3: 0x4b6f64206e6f6e6520626f646f7669000000000000000000000000000000001e
slot 4: 0x4b4e420000000000000000000000000000000000000000000000000000000006
slot 5: 0x000000000000000000000000f39fd6e51aad88f6f4ce6ab8827279cfffb92266
slot 6: 0x0000000000000000000000000000000000000000000000000000000000000000
slot 7: 0x0000000000000000000000000000000000000000000000000000000000000000
```
- Prepoznati slotovi: slot 0–2 su salda, dozvole i ukupna količina (prazni jer još nema bodova). Slot 3 je naziv: 4b6f64206e6f6e6520626f646f7669 su ASCII kodovi za "Kod none bodovi", a zadnji bajt 1e (30) je dvostruka duljina teksta (15 znakova). Slot 4 je simbol "KNB" (4b4e42, duljina 06 = 2·3). Slot 5 je adresa vlasnika iz Ownable (0xf39f...2266), iako je ta varijabla private. Slot 6 je mapping administratori; sam slot je prazan, a vrijednosti su na adresama izračunatim iz keccak256(adresa, 6).
- Zašto u ugovor nikad ne spremam lozinku, kod za popust ili osobni podatak: svaki čvor ima kopiju memorije ugovora i bilo tko može pročitati svaki slot samo s adresom ugovora, bez obzira na private.
- Commit:
8e625d9 (E5: sigurnosni pregled), 6656f02 (E5: test S1 (pada)), 1f3ac17 (E5: popravak S1)

## Vježba 6: čitanje na Etherscanu
- Transakcija objave: [0xd965…dfaf](https://sepolia.etherscan.io/tx/0xd965569124d0b93693164088a2588444003cd272a3a7c436bb2f6b0cffdbdfaf)

| Polje na Etherscanu | Što znači | Moja vrijednost |
|---|---|---|
| Status | Uspjela ili pala | Success |
| Block | U kojem je bloku i koliko potvrda ima | 12249958 (447 potvrda u trenutku čitanja) |
| From | Moj razvojni račun | 0x08254220aF89D7972d7F6C04259622Cf38391A37 |
| To | Contract Creation i adresa novog ugovora | 0xb3689cc9ec5a5b660dc0586ae5fb3438f3bb636a (Created) |
| Value | Objava ne šalje novac | 0 ETH |
| Gas Used | Koliko je posla mreža napravila | 11 689 945 (limit 11 783 890, iskorišteno 99,2 %) |
| Gas Price | Cijena jedne jedinice gasa (Gwei) | 0.00000001 Gwei (10 wei) |
| Transaction Fee | Gas Used × Gas Price | 0.00000000011689945 ETH |

- Gas lokalno (Vježba 4): 1 661 883. Isti kod kao na Sepoliji lokalno (nakon popravka S1 iz Vježbe 5): 1 692 599. Gas na Sepoliji: 11 689 945.
- Zašto su različiti: razlika 1 661 883 → 1 692 599 je zbog preklopljenog renounceOwnership iz Vježbe 5 (veći bytecode = više gasa). Razlika lokalno → Sepolija (oko 6,9 puta) nije zbog cijene gasa, jer cijena mijenja samo naknadu, a ne Gas Used. Sepolija je testna mreža za nadogradnje Ethereuma i po izmjerenim brojevima već naplaćuje stvaranje novog stanja (spremanje koda ugovora, prvi upis u slot) puno skuplje od lokalnog Hardhat čvora, koji koristi stara, jeftinija pravila. Isti uzorak vidi se i kod ostalih poziva: postaviAdministratora 48 369 lokalno → 130 389 na Sepoliji, dodijeliBodove 74 746 → 244 786. Načelo "gas mjeri posao, a ne mrežu" vrijedi samo dok obje mreže koriste ista pravila za gas.

- Događaji u transakciji dodjele ([0x7b45…6029](https://sepolia.etherscan.io/tx/0x7b45767c30a635289e359138d018de390d38bb0cc0da0512c98bbdb65bea6029#eventlog)), Logs (2):
    - `Transfer(from 0x0000…0000, to 0xCd2c…D8a1 (vito), tokens 10)`: standardni ERC-20 događaj; prijenos s nulte adrese znači da su bodovi stvoreni (mint). Emitira ga OpenZeppelinov `_mint`, ne moj kod.
    - `BodoviDodijeljeni(gost, iznos, razlog)`: moj događaj, ali Etherscan ga prikazuje samo kao sirovi hex jer ne zna izvorni kod (ugovor još nije verificiran). Topic 0 `0xa0c6908f…` je otisak naziva događaja, topic 1 je `gost` (vito, jer je `indexed`), a u Data su `iznos` = `0x0a` (10), duljina teksta `0x0c` (12 znakova) i `5072766120646f646a656c61` = "Prva dodjela" u ASCII-ju. Verifikacija u Dijelu 4 omogućuje da se događaj prikaže čitljivo.

- Kartica Contract na Etherscanu ([adresa ugovora](https://sepolia.etherscan.io/address/0xB3689cC9Ec5A5b660Dc0586aE5FB3438f3Bb636A#code)): prije verifikacije vidi se samo bytecode (`0x608060405234801561000f…`) i poruka "Verify and Publish". Iz bytecodea se ne može pročitati što ugovor radi; prepoznaju se samo selektori funkcija (npr. `a058b594` = postaviAdministratora, `2c352c8e` = jeAdministrator) ako već znaš nazive. Etherscan ipak prikazuje "Kod none bodovi (KNB)" jer ugovor odgovara na standardne ERC-20 pozive name() i symbol().

- Verifikacija (Sourcify): `npx hardhat verify sourcify --network sepolia 0xB3689cC9Ec5A5b660Dc0586aE5FB3438f3Bb636A`. Prvi pokušaj s minimalnim ulazom kompajlera nije prošao (bytecode na kraju sadrži hash metapodataka o svim datotekama kompajliranima zajedno), drugi s punim ulazom iz objave je prošao. Blockscout: "Contract source code verified (exact match)", a Read contract → balanceOf(vito) vraća 10.

- Zašto objava na Sepoliji troši moj ETH, a pokretanje testova ne troši ništa? 
Testovi se izvršavaju na lokalnom lancu u memoriji mog računala, gdje Hardhat sam stvara blokove i računi imaju lažnih 10 000 ETH. Na Sepoliji transakciju izvršavaju tuđi čvorovi (validatori) i za taj posao naplaćuju gas iz mog stvarnog (testnog) salda.

- Greška ili prijedlog AI-ja koji sam odbio: Nije bilo takve greške

