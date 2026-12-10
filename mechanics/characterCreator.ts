import { Armor } from "../entities/armor.ts";
import { Creature } from "../entities/creature.ts"; 
import { SPECIAL } from "../entities/special.ts"; 
import { Weapon } from "../items/weapon.ts";
import { rl } from "../utility/rl.ts";

async function acceptation(value:string,question:string) : Promise<string>{
    let acceptance:boolean=false;
    while(acceptance==false){
        let name:string=await rl.question(question); // tu macie przykład jak trza robić pobieranie danych od użytkownika, pamiętajcie robić rl.close() !!! - Wasz Książę Lisów <3
        console.log("Twój wybór został dokonany.");
        rl.close();

        let option:string=await rl.question("Czy akceptujesz swój wybór? (T)");
        rl.close();
        if(option.toUpperCase()=="T") acceptance=true;
    }
    return value;
}
let name:string="";
name=await acceptation(name,"Podaj imię : ");

let PlayerSpecial:SPECIAL=new SPECIAL(1,1,1,1,1,1,1);
let PlayerWeapon:Weapon=new Weapon(0,"Sword",5,5,5);
let PlayerArmor:Armor=new Armor(0,'Nothing',5);

let Player:Creature=new Creature(0,"Crevan",'M',8,1,8,0,PlayerSpecial,PlayerWeapon,PlayerArmor); // TUUUUUUUUUU MACIE PLAYERAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA

let PlayerJSON=JSON.stringify(Player);


