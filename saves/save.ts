import { writeFile } from "node:fs/promises";

interface Test {
  id: number;
  name: string;
}

async function saveJson(data: Test[]): Promise<void> {
  try {
    const json = JSON.stringify(data, null, 2);
    await writeFile("./saves/save.json", json, "utf-8");
  } catch (error) {
    console.error(error);
    throw error;
  }
}

const tests: Test[] = [
  {
    id: 1,
    name: "test1",
  },
  {
    id: 2,
    name: "test2",
  },
];
try {
  await saveJson(tests);
  console.log("Succesful save");
} catch (error) {
  console.log("Failed save");
}