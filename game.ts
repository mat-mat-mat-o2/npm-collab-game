
import { Creature } from './entities/creature.ts';
import { ask, loop } from './terminal.ts';
import { createCharacter } from './mechanics/characterCreator.ts';
import type { Screen, Options } from './terminal.ts';
import { rl } from './utility/rl.ts';
import { Player } from './mechanics/characterCreator.ts';

type Location = 'nabrzeże' | 'magazyn' | 'podnóże' | 'szczyt';
let where: Location = 'nabrzeże';
let chestOpened = false;
let chestJustOpened = false;
const MAX_HP = 8;

function goTo(target: Location): () => void
{
  return () =>
  {
    where = target;
    chestJustOpened = false;
  };
}

function screen(player: Creature): Screen
{
  const hp = `PŻ ${player.getHP()}/${MAX_HP}`;

  if (where === 'nabrzeże')
  {
    const description = ['Przy pomoście czeka latarnik. Obok niego stoi skrzynia.'];
    if (chestOpened && !chestJustOpened) description.push('Skrzynia po rękawicach jest pusta.');

    const options: Options[] = [{ lyrics: 'Porozmawiaj: Latarnik', action: () => 'Latarnik: Lampa zgasła. Mam do ciebie dwie prośby. Pozbądź się kraba, który zajął magazyn. Gdy odzyskasz kryształ, zanieś go na szczyt i uruchom lampę. Za każdą wykonaną pracę odbierzesz tu nagrodę.' },];
    if (!chestOpened)
    {
      options.push({
        lyrics: 'Otwórz skrzynię',
        action: () =>
        {
          chestOpened = true;
          chestJustOpened = true;
          return 'W skrzyni znajdujesz parę grubych rękawic portowych. Teraz możesz pewniej chwycić przeciwnika.';
        },
      });
    }
    options.push({ lyrics: 'Idź: Magazyn', action: goTo('magazyn') });
    options.push({ lyrics: 'Idź: Podnóże', action: goTo('podnóże') });

    return {
      header: `PORT / Nabrzeże   |   ${hp}`,
      description,
      goal: 'Cel: porozmawiaj z miejscowym NPC.',
      options,
    };
  }

  if (where === 'magazyn')
  {
    return {
      header: `PORT / Magazyn   |   ${hp}`,
      description: ['Między dwoma stosami sieci coś zazgrzytało. Krab przesuwa szczypce po posadzce. Spod jego pancerza prześwituje błękitne światło.'],
      options: [{ lyrics: 'Idź: Nabrzeże', action: goTo('nabrzeże') }],
    };
  }

  if (where === 'podnóże')
  {
    return {
      header: `PORT / Podnóże   |   ${hp}`,
      description: ['Ścieżka prowadzi do podnóża latarni. Mokre stopnie znikają w górze.'],
      options: [
        { lyrics: 'Idź: Szczyt', action: goTo('szczyt') },
        { lyrics: 'Idź: Nabrzeże', action: goTo('nabrzeże') },
      ],
    };
  }

  return {
    header: `PORT / Szczyt   |   ${hp}`,
    description: ['Na szczycie widać pusty uchwyt lampy.'],
    options: [{ lyrics: 'Idź: Podnóże', action: goTo('podnóże') }],
  };
}

async function main(): Promise<void>
{
  console.log('Latarnia na Mewiej Wyspie\n');

  await createCharacter();

  await loop(() => screen(Player));
}

await main();

rl.close();
