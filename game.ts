import { Armor } from "./entities/armor.ts";
import { Creature } from "./entities/creature.ts";
import { SPECIAL } from "./entities/special.ts";
import {  Weapon } from "./items/weapon.ts";
import { rl } from "./utility/rl.ts";
import { loop } from './terminal.ts';
import type { Screen } from './terminal.ts';

type Location = 'nabrzeże' | 'podnóże';
let where: Location = 'nabrzeże';
const PZ = 8;

async function main(){
  function screen(): Screen 
  {
    if (where === 'nabrzeże') 
    {
      return {
        header: `PORT / Nabrzeże   |   PŻ ${PZ}/${PZ}`,
        description: ['Przy pomoście czeka latarnik. Obok niego stoi skrzynia.'],
        goal: 'Cel: porozmawiaj z miejscowym NPC.',
        options: [{ lyrics: 'Idź: Podnóże', action: () => { where = 'podnóże'; } }],
      };
    }

    return {
      header: `PORT / Podnóże   |   PŻ ${PZ}/${PZ}`,
      description: ['Mokre stopnie znikają w górze.'],
      options: [{ lyrics: 'Idź: Nabrzeże', action: () => { where = 'nabrzeże'; } }],
    };
  }

  await loop(screen, { title: 'Latarnia na Mewiej Wyspie' });
}

main();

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
