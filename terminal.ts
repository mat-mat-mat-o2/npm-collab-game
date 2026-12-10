import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

export type Opcja = { tekst: string; akcja: () => string | void };
export type Ekran = { naglowek: string; opis: string[]; cel?: string; opcje: Opcja[]; };
export type Skroty = Record<string, () => string | void>;
export type Wybor = | { typ: 'numer'; numer: number } | { typ: 'skrot'; klawisz: string } | { typ: 'blad'; powod: string };

const SKROTY = ['i', 'z', 's', 'w', 'q'];
const LEGENDA = '[i] Postać i plecak   [z] Zadania   [s] Zapisz   [w] Wczytaj   [q] Wyjdź';

export function interpretuj(linia: string, liczbaOpcji: number): Wybor 
{
  const t = linia.trim().toLowerCase();
  if (t === '') return { typ: 'blad', powod: 'Wpisz numer opcji albo skrót.' };
  if (SKROTY.includes(t)) return { typ: 'skrot', klawisz: t };
  if (!/^\d+$/.test(t)) return { typ: 'blad', powod: `„${t}” to nie numer ani skrót.` };

  const numer = Number(t);

  if (numer < 1 || numer > liczbaOpcji) 
  {
    return { typ: 'blad', powod: `Wybierz numer od 1 do ${liczbaOpcji}.` };
  }
  return { typ: 'numer', numer };
}

function pokaz(ekran: Ekran, komunikat?: string): void 
{
  if (komunikat) console.log(`${komunikat}\n`);
  console.log(ekran.naglowek);

  for (const linia of ekran.opis) console.log(linia);
  if (ekran.cel) console.log(ekran.cel);
  ekran.opcje.forEach((o, i) => console.log(`${i + 1}. ${o.tekst}`));
  console.log(LEGENDA);
}

type Ustawienia = { tytul?: string; skroty?: Skroty };

function obsluzWpis(linia: string, ekran: Ekran, skroty: Skroty): { koniec: boolean; komunikat?: string } 
{
  const wybor = interpretuj(linia, ekran.opcje.length);

  if (wybor.typ === 'blad') 
  {
    return { koniec: false, komunikat: wybor.powod };
  }

  if (wybor.typ === 'numer') 
  {
    const komunikat = ekran.opcje[wybor.numer - 1].akcja();
    return { koniec: false, komunikat: komunikat || undefined };
  }

  if (wybor.klawisz === 'q') 
  {
    return { koniec: true };
  }
  const obsluga = skroty[wybor.klawisz];

  if (!obsluga) 
  {
    return { koniec: false, komunikat: 'Ta komenda będzie dostępna później.' };
  }

  return { koniec: false, komunikat: obsluga() || undefined };
}

export async function petla(budujEkran: () => Ekran, ustawienia: Ustawienia = {}): Promise<void> 
{
  const rl = createInterface({ input: stdin, output: stdout });
  rl.setPrompt('> ');

  if (ustawienia.tytul) console.log(`${ustawienia.tytul}\n`);
  let ekran = budujEkran();
  pokaz(ekran);
  rl.prompt();

  for await (const linia of rl) 
  {
    const wynik = obsluzWpis(linia, ekran, ustawienia.skroty ?? {});
    if (wynik.koniec) break;

    ekran = budujEkran();
    console.log();
    pokaz(ekran, wynik.komunikat);
    rl.prompt();
  }

  rl.close();
}