import { rl } from './utility/rl.ts';
import { save } from './saves/save.ts';
import { load } from './saves/load.ts';

// TEST DATA for save/load
interface Test {
  id: number;
  name: string;
}
const tests: Test[] = [
  { id: 1, name: "test1", },
  { id: 2, name: "test2", },
];
// TEST DATA

type Reply = string | void;

export type Options = { lyrics: string; action: () => Reply | Promise<Reply> };
export type Screen = { header: string; description: string[]; goal?: string; options: Options[];};
export type Shortcut = Record<string, () => Reply | Promise<Reply>>;
export type Choice = | { type: 'number'; number: number } | { type: 'shortcut'; key: string } | { type: 'error'; reason: string };
type Settings = { shortcuts?: Shortcut };
const SHORTCUTS = ['i', 'z', 's', 'w', 'q'];
const LEGEND = '[i] Postać i plecak   [z] Zadania   [s] Zapisz   [w] Wczytaj   [q] Wyjdź';
const lines = rl[Symbol.asyncIterator]();

export async function ask(question: string): Promise<string | null>
{
  rl.setPrompt(question);
  rl.prompt();

  const next = await lines.next();
  return next.done ? null : next.value;
}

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

async function handleInput(line: string, screen: Screen, shortcuts: Shortcut): Promise<{ quit: boolean; message?: string }>
{
  const choice = interpret(line, screen.options.length);

  switch (choice.type)
  {
    case 'error':
      return { quit: false, message: choice.reason };

    case 'number':
    {
      const message = await screen.options[choice.number - 1].action();
      return { quit: false, message: message || undefined };
    }

    case 'shortcut':
      switch (choice.key)
      {
        case 's':
          return { quit: false, message: await save(tests) }

        case 'w':
          const cos = await load();
          if(cos.data != null) {
            console.log(cos.data);
          }
          return {quit: false, message: cos.message };

        case 'q':
          return { quit: true };

        default:
        {
          const handler = shortcuts[choice.key] ?? (() => 'Ta komenda będzie dostępna później.');
          const message = await handler();
          return { quit: false, message: message || undefined };
        }
      }
  }
}

export async function loop(buildScreen: () => Screen, settings: Settings = {}): Promise<void>
{
  let screen = buildScreen();
  show(screen);

  while (true)
  {
    const line = await ask('> ');
    if (line === null) break; 

    const result = await handleInput(line, screen, settings.shortcuts ?? {});
    if (result.quit) break;

    screen = buildScreen();
    console.log();
    show(screen, result.message);
  }

  rl.close();
}