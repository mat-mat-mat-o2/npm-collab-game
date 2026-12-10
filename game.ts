import { petla } from './terminal.ts';
import type { Ekran } from './terminal.ts';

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
