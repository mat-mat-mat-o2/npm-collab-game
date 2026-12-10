import { Armor } from "./entities/armor.ts";
import { Creature } from "./entities/creature.ts";
import { SPECIAL } from "./entities/special.ts";
import { RangedWeapon, Weapon } from "./items/weapon.ts";
import { rl } from "./utility/rl.ts";

let PlayerSpecial:SPECIAL=new SPECIAL(1,1,1,1,1,1,1);
let PlayerWeapon:Weapon=new RangedWeapon(0,'Bow',2,4);
let PlayerArmor:Armor=new Armor(0,'Nothing',5);
let Player:Creature=new Creature(0,"Crevan",'M',8,1,8,0,PlayerSpecial,PlayerWeapon,PlayerArmor);
let PlayerJSON=JSON.stringify(Player);

console.log("Player stats:  ");
console.log(PlayerJSON);

let name:string=await rl.question("Podaj imię : "); // tu macie przykład jak trza robić pobieranie danych od użytkownika, pamiętajcie robić rl.close() !!! - Wasz Książę Lisów <3
console.log("Hello there, "+name+" fella");
rl.close()
