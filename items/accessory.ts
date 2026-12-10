import {Item} from "./item.ts";

class Accessories extends Item{
    private addHp:number;
    private addMana:number;
    private addDefense:number;
    
    private addStrength:number;
    private addPerception:number;
    private addEndurance:number;
    private addCharisma:number;
    private addIntelligence:number;
    private addAgility:number;
    private addLuck:number;

    constructor(id:number, name:string, addHp:number, addMana:number, addDefense:number, addStrength:number, addPerception:number, addEndurance:number, addCharisma:number, addIntelligence:number, addAgility:number, addLuck:number)
    {
        super(id, name);
        this.addHp=addHp;
        this.addMana=addMana;
        this.addDefense=addDefense;
        this.addStrength=addStrength;
        this.addPerception=addPerception;
        this.addEndurance=addEndurance;
        this.addCharisma=addCharisma;
        this.addIntelligence=addIntelligence;
        this.addAgility=addAgility;
        this.addLuck=addLuck;
    }

}