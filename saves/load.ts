import { readFile } from "node:fs/promises";

interface Test {
  id: number;
  name: string;
}

async function getData() {
    try {
        const json = await readFile("./saves/save.json", "utf-8");
        const data: Test[] = JSON.parse(json);
    
        console.log(data);
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}


try {
  await getData();
  console.log("Succesful load");
} catch (error) {
  console.log("Failed load");
}