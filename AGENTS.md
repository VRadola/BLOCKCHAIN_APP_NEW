# Pravila projekta

## Projekt
- Naziv: Kod none
- Zajednica: kafić "Kod none"
- Opis: Web stranica kafića "Kod none" (predstavljanje, meni, radno vrijeme i kontakt) s budućim programom vjernosti na blockchainu, namijenjena gostima kafića.

## Stack (koristi točno ove verzije)
- Frontend: Vue 3 (script setup), Pinia, Vite, u mapi frontend/
- Pametni ugovori (od T4): Solidity ^0.8.24, OpenZeppelin Contracts 5.x,
  Hardhat 3 (JavaScript, ESM, network.connect()), testovi: Mocha + chai + ethers v6
- Lokalna mreža za testove i objavu: Hardhat node (chainId 31337)
- Mreža: Sepolia (chainId 11155111)

## Pravila rada
- Prije pisanja koda predloži kratak plan i pričekaj potvrdu.
- Mijenjaj samo datoteke potrebne za zadatak.
- Ne dodaj nove biblioteke bez pitanja.
- Svaka nova funkcija ugovora mora imati test, uključujući neuspješan slučaj.
- Za slanje ETH-a koristi call s provjerom, nikad transfer.
- Poruke u require piši bez dijakritike.
- Nikad ne traži, ne ispisuj i ne spremaj privatne ključeve.
- Na kraju ukratko objasni što si promijenio i zašto.

## Greške koje je AI već radio u ovom projektu
- T4: sam je odabrao kriterije prihvaćanja i odmah napisao ugovor i testove. Kriterije za SPEC.md uvijek prvo prikaži i pričekaj potvrdu.
- T6: na Sepoliji je dva puta pogodio gasLimit (100 000, pa 200 000) umjesto da prvo izmjeri, pa su transakcije ostale bez gasa. Za javnu mrežu uvijek koristi procjenu čvora (estimateGas) uz rezervu, a ne fiksni broj.
