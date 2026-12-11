import { writeFile } from "node:fs/promises";

interface Test {
  id: number;
  name: string;
}

export async function save(data: Test[]): Promise<string> {
  try {
    const json = JSON.stringify(data, null, 2);
    await writeFile("./saves/save.json", json, "utf-8");
    return "Succesful save";
  } catch (error) {
    let message: string = "";
    if (typeof error === "object" && error !== null && "message" in error) {
      message += `${error.message}\n`;
    }
    message += "Failed save";
    return message;
  }
}