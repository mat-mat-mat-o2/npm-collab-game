import { Armor } from './entities/armor.ts';
import { Creature } from './entities/creature.ts';
import { SPECIAL } from './entities/special.ts';
import { Weapon } from './items/weapon.ts';
import { ask, loop } from './terminal.ts';
import type { Screen, Options } from './terminal.ts';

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

function createPlayer(name: string, sex: string): Creature
{
  return new Creature(
    0, name, sex, MAX_HP, 1, 8, 0,
    new SPECIAL(1, 1, 1, 1, 1, 1, 1),
    new Weapon(0, 'Sword', 1,5, 5, 5,"MELEE"),
    new Armor(0, 'Nothing', 5),
  );
}

async function askName(): Promise<string | null>
{
  while (true)
  {
    const answer = await ask('Podaj imię: ');
    if (answer === null) return null;

    const name = answer.trim();
    if (name !== '' && name.length <= 20) return name;
    console.log('Imię musi mieć od 1 do 20 znaków.');
  }
}

async function askSex(): Promise<string | null>
{
  while (true)
  {
    const answer = await ask('Płeć (K/M/N): ');
    if (answer === null) return null;

    const sex = answer.trim().toUpperCase();
    if (sex === 'K' || sex === 'M' || sex === "N") return sex;
    console.log('Wpisz K, M lub N.');
  }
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

  const name = await askName();
  if (name === null) return;

  const sex = await askSex();
  if (sex === null) return;

  const player = createPlayer(name, sex);
  console.log(`\nWitaj, ${name}.\n`);

  await loop(() => screen(player));
}

await main();
