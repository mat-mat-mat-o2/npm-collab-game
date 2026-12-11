import { Armor } from "../entities/armor.ts";
import { Creature } from "../entities/creature.ts"; 
import { SPECIAL } from "../entities/special.ts"; 
import { Weapon } from "../items/weapon.ts";
import { rl } from "../utility/rl.ts";

let name:string="";
let sex:string="";  
let avaiblePoints=25;

let PlayerSpecial:SPECIAL=new SPECIAL(1,1,1,1,1,1,1);
let NothingWeapon:Weapon=new Weapon(0,"Noting",1,1,1,1,"MELEE");
let NothingArmor:Armor=new Armor(0,'Nothing',0);

export let Player:Creature=new Creature(0,name,sex,8,1,8,0,PlayerSpecial,NothingWeapon,NothingArmor); // TUUUUUUUUUU MACIE PLAYERAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA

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

function creatureStats(Creature:Creature){
    console.log("-------------------------");
    console.log("Strength : " +(Creature.getSPECIAL().getStrength()));
    console.log("Perception : " +((Creature.getSPECIAL().getPerception())));
    console.log("Endurance : " +(Creature.getSPECIAL().getEndurance()));
    console.log("Charisma : " +(Creature.getSPECIAL().getCharisma()));
    console.log("Intelligence : " +Creature.getSPECIAL().getIntelligence());
    console.log("Agility : " +(Creature.getSPECIAL().getAgility()));
    console.log("Luck : " +(Creature.getSPECIAL().getLuck()));
    console.log("-------------------------");
}

function howManyPoints(){
    console.log("-------------------------");
    console.log("Dostępne punkty : "+avaiblePoints);
     console.log("-------------------------");
}

function pointDispose(additionOption:number,getStat:number,setStat:(val:number)=>void){
     if(getStat<=3){
        if(additionOption==1 && avaiblePoints>=1) {
            setStat(getStat+1)
            avaiblePoints--;
        }
        else if(avaiblePoints<1) console.log("Niewystarczająco punktów, mano.");
        else if(getStat>1 && additionOption==-1) {
            setStat(getStat-1);
            avaiblePoints++;
        }
        else console.log("Bruh, chcesz mieć umiejętność na minusie??? Sucks to be ya'.");
    }
    else if(getStat>3 && getStat<7){
        if(getStat==10) console.log("Woah brudda, 10 to jest maximum ile możesz mieć punktów w umiejętności")
        else if(additionOption==1 && avaiblePoints>=5){
           setStat(getStat+1);
            avaiblePoints-=3;
        } 
        else if(avaiblePoints<2)console.log("Niewystarczająco punktów, mano.");
        else if(additionOption==-1) {
            setStat(getStat-1);
            avaiblePoints+=3;
        }
    }
        else if(getStat>=7 ){
        if(getStat==10) console.log("Woah brudda, 10 to jest maximum ile możesz mieć punktów w umiejętności")
        else if(additionOption==1 && avaiblePoints>=5){
            setStat(getStat+1);
            avaiblePoints-=5;
        } 
        else if(avaiblePoints<5)console.log("Niewystarczająco punktów, mano.");
        else if(additionOption==-1) {
            setStat(getStat-1);
            avaiblePoints+=5;
        }
    }
}

async function SPECIALInput(){
        let additionOption:number=0;
        let playerOption:string="O";
        howManyPoints();
        creatureStats(Player);
        
        while(additionOption==0){
            playerOption=String(await rl.question("Podaj czy chcesz dodać punkt umiejętności czy odjąć (+ / -) : ")) ;
            if(playerOption=="+") additionOption=1;
            if(playerOption=="-") additionOption=-1;
        }
        playerOption=String(await rl.question("Podaj umiejętność (S / P / E / C / I / A / L)  : "));
       playerOption= playerOption.toUpperCase();
        switch(playerOption){
            case "S":{
                if(additionOption==1) pointDispose(additionOption,Player.getSPECIAL().getStrength(),(val: number) => Player.getSPECIAL().setStrength(val));
                if(additionOption==-1) pointDispose(additionOption,Player.getSPECIAL().getStrength(),(val: number) => Player.getSPECIAL().setStrength(val));
                break;
            }
            case "P":{
                if(additionOption==1) pointDispose(additionOption,Player.getSPECIAL().getPerception(),(val: number) => Player.getSPECIAL().setPerception(val));
                if(additionOption==-1) pointDispose(additionOption,Player.getSPECIAL().getPerception(),(val: number) => Player.getSPECIAL().setPerception(val));
                break;
            }
            case "E":{
                if(additionOption==1) pointDispose(additionOption,Player.getSPECIAL().getEndurance(),(val: number) => Player.getSPECIAL().setEndurance(val));
                if(additionOption==-1) pointDispose(additionOption,Player.getSPECIAL().getEndurance(),(val: number) => Player.getSPECIAL().setEndurance(val));
                break;
            }
            case "C":{
                if(additionOption==1) pointDispose(additionOption,Player.getSPECIAL().getCharisma(),(val: number) => Player.getSPECIAL().setCharisma(val));
                if(additionOption==-1) pointDispose(additionOption,Player.getSPECIAL().getCharisma(),(val: number) => Player.getSPECIAL().setCharisma(val));
                break;
            }
            case "I":{
                if(additionOption==1) pointDispose(additionOption,Player.getSPECIAL().getIntelligence(),(val: number) => Player.getSPECIAL().setIntelligence(val));
                if(additionOption==-1) pointDispose(additionOption,Player.getSPECIAL().getIntelligence(),(val: number) => Player.getSPECIAL().setIntelligence(val));
                break;
            }
            case "A":{
                if(additionOption==1) pointDispose(additionOption,Player.getSPECIAL().getAgility(),(val: number) => Player.getSPECIAL().setAgility(val));
                if(additionOption==-1) pointDispose(additionOption,Player.getSPECIAL().getAgility(),(val: number) => Player.getSPECIAL().setAgility(val));
                break;
            }
            case "L":{
                if(additionOption==1) pointDispose(additionOption,Player.getSPECIAL().getLuck(),(val: number) => Player.getSPECIAL().setLuck(val));
                if(additionOption==-1) pointDispose(additionOption,Player.getSPECIAL().getLuck(),(val: number) => Player.getSPECIAL().setLuck(val));
                break;
            }
            default:{
                console.log("Takiej opcji SPECIAL nie ma w tej egzystencji niestety muchacho.");
            }
        }
    }

async function createCharacter(){
    name=await acceptation(name,"Podaj imię : ");
    sex=await acceptation(sex,"Podaj swój sex: ");

    Player.setName(name);
    Player.setSex(sex);

    let proceed:string="N";

    while(proceed!="T"){
        await SPECIALInput();
        creatureStats(Player);
        proceed=String(await rl.question("Skończyłeś dysponować punktami? (T)")) ;
        proceed = proceed.toUpperCase();
    }
}

await createCharacter();

rl.close();
