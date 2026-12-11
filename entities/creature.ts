import { Armor} from "./armor.ts";
import { SPECIAL } from "./special.ts";
import {Weapon} from "../items/weapon.ts";

//Jetbrains mono

export class Creature{
    private id:number;
    private name:string;
    private sex:string;
    
    private hp:number;
    private dmg:number;
    private mana:number;
    private defense:number;
    
    private SPECIAL:SPECIAL;

    private inHand:Weapon;
    private armorSet: Armor;

    constructor(id:number,name:string,sex:string,hp:number,dmg:number,mana:number,defense:number,SPECIAL:SPECIAL,inHand:Weapon,armorSet:Armor){
        this.id=id;
        this.name=name;
        this.sex=sex;
        this.hp=hp;
        this.dmg=dmg;
        this.mana=mana;
        this.defense=defense;

        this.SPECIAL=SPECIAL;

        this.inHand=inHand;
        this.armorSet=armorSet;
    }

    //MAIN STATS

    public getId() : number {return this.id};
    public setId(id:number) : void {this.id=id};

    public getName() : string {return this.name};
    public setName(name:string) : void {this.name=name};

    public getSex() : string {return this.sex};
    public setSex(sex:string) : void {this.sex=sex};

    public getHP() : number {return this.hp};
    public setHP(hp:number) : void {this.hp=hp};

    public getDMG() : number {return this.dmg};
    public setDMG(dmg:number) : void {this.dmg=dmg};

    public getMana() : number {return this.mana};
    public setMana(mana:number) : void {this.mana=mana};

    public getDef() : number {return this.defense};
    public setDef(defense:number) : void {this.defense=this.defense};

   public getSPECIAL() : SPECIAL {return this.SPECIAL};
    public setSPECIAL(special:SPECIAL) : void {this.SPECIAL=special};

    public getInHand() : Weapon {return this.inHand};
    public setInHand(inHand:Weapon) : void {this.inHand=inHand};

    public getArmorSet() :  Armor {return this.armorSet};
    public setArmorSet(armorSet:Armor) : void {this.armorSet=armorSet};
}