import { readFile } from "node:fs/promises";

interface Test {
    id: number;
    name: string;
}

async function getData() {
    try {
        const json = await readFile("./saves/save.json", "utf-8");
        const data: Test[] = JSON.parse(json);

        if(data === null || typeof data !== "object" || !Array.isArray(data)) {
            throw new Error("JSON does not contain an array")
        }

        data.forEach((item) => {
        if(typeof item.id != "number" || typeof item.name != "number") {
            throw new Error("Invalid data type")
        }
        })
        
        console.log(data);
        return data;
    } catch (error) {
        if(typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT") {
            console.log("No save has been made")
        } else if (typeof error === "object" && error !== null && "message" in error) {
            console.log(error.message);
        }
        throw error;
    }
}

try {
    await getData();
    console.log("Succesful load");
} catch (error) {
    console.log("Failed load");
}