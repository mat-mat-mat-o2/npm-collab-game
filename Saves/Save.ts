import { writeFile } from "node:fs/promises";

interface Test {
  id: number;
  name: string;
}

async function saveJson<T>(filePath: string, data: T): Promise<void> {
  try {
    const json = JSON.stringify(data, null, 2);
    await writeFile(filePath, json, "utf-8");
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
  await saveJson("./saves2/save.json", tests);
  console.log("Succesful save");
} catch (error) {
  console.log("Failed save");
}