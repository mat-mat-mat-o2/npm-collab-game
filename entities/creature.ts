import { Armor } from "./armor.ts";

class Creature{
    private id:number;
    private name:string;
    private hp:number;
    private dmg:number;
    private mana:number;
    private defense:number;
    
    private strength:number;
    private perception:number;
    private endurance:number;
    private charisma:number;
    private intelligence:number;
    private agility:number;
    private luck:number;

    private inHand:string;
    private armorSet: Armor;

    constructor(id:number,name:string,hp:number,dmg:number,mana:number,defense:number,strength:number,perception:number,endurance:number,charisma:number,intelligence:number,agility:number,luck:number,inHand:string,armorSet:Armor){
        this.id=id;
        this.name=name;
        this.hp=hp;
        this.dmg=dmg;
        this.mana=mana;
        this.defense=defense;

        this.strength=strength;
        this.perception=perception;
        this.endurance=endurance;
        this.charisma=charisma;
        this.intelligence=intelligence;
        this.agility=agility;
        this.luck=luck;

        this.inHand=inHand;
        this.armorSet=armorSet;
    }

    public getId() : number {return this.id};
    public setId(id:number) : void {this.id=id};

}