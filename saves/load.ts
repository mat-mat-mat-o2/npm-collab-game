import { readFile } from "node:fs/promises";

interface Test {
    id: number;
    name: string;
}

export async function load(): Promise<{data: Test[] | null, message: string}> {
    try {
        const json = await readFile("./saves/save.json", "utf-8");
        const data: Test[] = JSON.parse(json);

        if(data === null || typeof data !== "object" || !Array.isArray(data)) {
            throw new Error("JSON does not contain an array")
        }

        data.forEach((item) => {
        if(typeof item.id != "number" || typeof item.name != "string") {
            throw new Error("Invalid data type")
        }
        })

        return {data: data, message: "Succesful load"};
    } catch (error) {
        let message: string ="";
        if(typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT") {
            message = "No save has been made\n";
        } else if (typeof error === "object" && error !== null && "message" in error) {
            message = `${error.message}\n`;
        }
        message += "Failed load";
        return {data: null, message: message};
    }
}