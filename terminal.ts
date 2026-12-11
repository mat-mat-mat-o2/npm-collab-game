import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

export type Options = { lyrics: string; action: () => string | void };
export type Screen = { header: string; description: string[]; goal?: string; options: Options[]; };
export type Shortcut = Record<string, () => string | void>;
export type Choice = | { type: 'number'; number: number } | { type: 'shortcut'; key: string } | { type: 'error'; reason: string };

type Settings = { title?: string; shortcuts?: Shortcut };

const SHORTCUTS = ['i', 'z', 's', 'w', 'q'];
const LEGEND = '[i] Postać i plecak   [z] Zadania   [s] Zapisz   [w] Wczytaj   [q] Wyjdź';

export function interpret(line: string, number_of_options: number): Choice
{
  const t = line.trim().toLowerCase();

  if (t === '') return { type: 'error', reason: 'Wpisz numer opcji albo skrót.' };
  if (SHORTCUTS.includes(t)) return { type: 'shortcut', key: t };
  if (!/^\d+$/.test(t)) return { type: 'error', reason: `„${t}” to nie numer ani skrót.` };

  const number = Number(t);

  if (number < 1 || number > number_of_options)
  {
    return { type: 'error', reason: `Wybierz numer od 1 do ${number_of_options}.` };
  }
  return { type: 'number', number };
}

function show(screen: Screen, message?: string): void
{
  if (message) console.log(`${message}\n`);
  console.log(screen.header);

  for (const line of screen.description) console.log(line);
  if (screen.goal) console.log(screen.goal);
  screen.options.forEach((option, i) => console.log(`${i + 1}. ${option.lyrics}`));
  console.log(LEGEND);
}

function handleInput(line: string, screen: Screen, shortcuts: Shortcut): { quit: boolean; message?: string }
{
  const choice = interpret(line, screen.options.length);

  switch (choice.type)
  {
    case 'error':
      return { quit: false, message: choice.reason };

    case 'number':
    {
      const message = screen.options[choice.number - 1].action();
      return { quit: false, message: message || undefined };
    }

    case 'shortcut':
      switch (choice.key)
      {
        case 'q':
          return { quit: true };
        
        default:
        {
          const handler = shortcuts[choice.key] ?? (() => 'Ta komenda będzie dostępna później.');
          return { quit: false, message: handler() || undefined };
        }
      }
  }
}

export async function loop(buildScreen: () => Screen, settings: Settings = {}): Promise<void>
{
  const rl = createInterface({ input: stdin, output: stdout });
  rl.setPrompt('> ');

  if (settings.title) console.log(`${settings.title}\n`);
  let screen = buildScreen();
  show(screen);
  rl.prompt();

  for await (const line of rl)
  {
    const result = handleInput(line, screen, settings.shortcuts ?? {});
    if (result.quit) break;

    screen = buildScreen();
    console.log();
    show(screen, result.message);
    rl.prompt();
  }

  rl.close();
}