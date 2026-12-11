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