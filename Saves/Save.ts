import { writeFile } from "node:fs/promises";

interface User {
  id: number;
  name: string;
  email: string;
}

async function saveJson<T>(filePath: string, data: T): Promise<void> {
  const json = JSON.stringify(data, null, 2);

  await writeFile(filePath, json, "utf-8");
}

// Przykład użycia
const users: User[] = [
  {
    id: 1,
    name: "Jan",
    email: "jan@example.com",
  },
  {
    id: 2,
    name: "Anna",
    email: "anna@example.com",
  },
];

await saveJson("./data/users.json", users);
console.log("udane");