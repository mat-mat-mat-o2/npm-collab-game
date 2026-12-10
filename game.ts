import { petla } from './terminal.ts';
import type { Ekran } from './terminal.ts';
import { Armor } from "./entities/armor.ts";
import { Creature } from "./entities/creature.ts";
import { SPECIAL } from "./entities/special.ts";
import {  Weapon } from "./items/weapon.ts";
import { rl } from "./utility/rl.ts";

type Lokacja = 'nabrzeże' | 'podnóże';
let gdzie: Lokacja = 'nabrzeże';
const PZ = 8;

function ekran(): Ekran 
{
  if (gdzie === 'nabrzeże') 
  {
    return {
      naglowek: `PORT / Nabrzeże   |   PŻ ${PZ}/${PZ}`,
      opis: ['Przy pomoście czeka latarnik. Obok niego stoi skrzynia.'],
      cel: 'Cel: porozmawiaj z miejscowym NPC.',
      opcje: [{ tekst: 'Idź: Podnóże', akcja: () => { gdzie = 'podnóże'; } }],
    };
  }

  return {
    naglowek: `PORT / Podnóże   |   PŻ ${PZ}/${PZ}`,
    opis: ['Mokre stopnie znikają w górze.'],
    opcje: [{ tekst: 'Idź: Nabrzeże', akcja: () => { gdzie = 'nabrzeże'; } }],
  };
}

await petla(ekran, { tytul: 'Latarnia na Mewiej Wyspie' });

let PlayerSpecial:SPECIAL=new SPECIAL(1,1,1,1,1,1,1);
let PlayerWeapon:Weapon=new Weapon(0,"Sword",5,5,5);
let PlayerArmor:Armor=new Armor(0,'Nothing',5);
let Player:Creature=new Creature(0,"Crevan",'M',8,1,8,0,PlayerSpecial,PlayerWeapon,PlayerArmor);
let PlayerJSON=JSON.stringify(Player);

console.log("Player stats:  ");
console.log(PlayerJSON);

let name:string=await rl.question("Podaj imię : "); // tu macie przykład jak trza robić pobieranie danych od użytkownika, pamiętajcie robić rl.close() !!! - Wasz Książę Lisów <3
console.log("Hello there, "+name+" fella");
rl.close()