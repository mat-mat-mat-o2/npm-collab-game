import { Armor } from "../entities/armor.ts";
import { Creature } from "../entities/creature.ts"; 
import { SPECIAL } from "../entities/special.ts"; 
import { Weapon } from "../items/weapon.ts";
import { rl } from "../utility/rl.ts";

async function acceptation(value:string,question:string) : Promise<string>{
    let acceptance:boolean=false;
    while(acceptance==false){
        value=await rl.question(question); // tu macie przykład jak trza robić pobieranie danych od użytkownika, pamiętajcie robić rl.close() !!! - Wasz Książę Lisów <3
        console.log("Twój wybór został dokonany.");

        let option:string=await rl.question("Czy akceptujesz swój wybór? (T)");
        if(option.toUpperCase()=="T") acceptance=true;
    }
    return value;
}

let name:string="";
let sex:string="";
let avaiblePoints=25;

name=await acceptation(name,"Podaj imię : ");
sex=await acceptation(sex,"Podaj swój sex: ");

let PlayerSpecial:SPECIAL=new SPECIAL(1,1,1,1,1,1,1);
let NothingWeapon:Weapon=new Weapon(0,"Noting",1,1,1,1,"MELEE");
let NothingArmor:Armor=new Armor(0,'Nothing',0);

export let Player:Creature=new Creature(0,name,sex,8,1,8,0,PlayerSpecial,NothingWeapon,NothingArmor); // TUUUUUUUUUU MACIE PLAYERAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA

async function SPECIALInput(){
    let additionOption:number=0;
    let playerOption:string="O";
    console.log("-------------------------");
    console.log("Dostępne punkty : "+avaiblePoints);
    console.log("-------------------------");
    console.log("Strength : " +(Player.getSPECIAL().getStrength()));
    console.log("Perception : " +(Player.getSPECIAL().getPerception()));
    console.log("Endurance : " +(Player.getSPECIAL().getEndurance()));
    console.log("Charisma : " +(Player.getSPECIAL().getCharisma()));
    console.log("Intelligence : " +(Player.getSPECIAL().getIntelligence()));
    console.log("Agility : " +(Player.getSPECIAL().getAgility()));
    console.log("Luck : " +(Player.getSPECIAL().getLuck()));
    console.log("-------------------------");
    while(additionOption==0){
        playerOption=String(await rl.question("Podaj czy chcesz dodać punkt umiejętności czy odjąć (+ / -)")) ;
        if(playerOption=="+") additionOption=1;
        if(playerOption=="-") additionOption=-1;
    }
    playerOption=String(await rl.question("Podaj umiejętność (S / P / E / C / I / A / L)"));
    switch(playerOption){
        case "S":{
            if(Player.getSPECIAL().getStrength()<=5){
                if(additionOption==1 && avaiblePoints>=1) {
                    Player.getSPECIAL().setStrength(Player.getSPECIAL().getStrength()+1)
                    avaiblePoints--;
                }
                else if(avaiblePoints<1) console.log("Niewystarczająco punktów, mano.");
                else if(Player.getSPECIAL().getStrength() >1 && additionOption==-1) {
                    Player.getSPECIAL().setStrength(Player.getSPECIAL().getStrength()-1);
                    avaiblePoints++;
                }
                else console.log("Bruh, chcesz mieć umiejętność na minusie??? Sucks to be ya'.");
            }
            if(Player.getSPECIAL().getStrength()>5){
                if(Player.getSPECIAL().getStrength()==10) console.log("Woah brudda, 10 to jest maximum ile możesz mieć punktów w umiejętności")
                else if(additionOption==1 && avaiblePoints>=2){
                    Player.getSPECIAL().setStrength(Player.getSPECIAL().getStrength()+1);
                    avaiblePoints-=2;
                } 
                else if(avaiblePoints<2)console.log("Niewystarczająco punktów, mano.");
                else if(additionOption==-1) {
                    Player.getSPECIAL().setStrength(Player.getSPECIAL().getStrength()-1);
                    avaiblePoints+=2;
                }
            }
            break;
        }
        default:{
            console.log("Takiej opcji SPECIAL nie ma w tej egzystencji niestety muchacho.");
        }
    }
}

let proceed:string="N";

while(proceed!="T"){
    await SPECIALInput();
    proceed=String(await rl.question("Skończyłeś dysponować punktami? (T)")) ;
}

let PlayerJSON=JSON.stringify(Player);

rl.close();
