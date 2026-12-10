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
    private addAtkSpd:number;

    constructor(id:number, name:string, addHp:number, addMana:number, addDefense:number, addStrength:number, addPerception:number, addEndurance:number, addCharisma:number, addIntelligence:number, addAgility:number, addLuck:number, addAtkSpd:number)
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
        this.addAtkSpd=addAtkSpd;
    }

    public getAddHp() : number {return this.addHp};
    public setAddHp(addHp:number) : void {this.addHp=addHp};

    public getAddMana() : number {return this.addMana};
    public setAddMana(addMana:number) : void {this.addMana=addMana};

    public getAddDefense() : number {return this.addDefense};
    public setAddDefense(addDefense:number) : void {this.addDefense=addDefense};

    public getAddStrength() : number {return this.addStrength};
    public setAddStrength(addStrength:number) : void {this.addStrength=addStrength};

    public getAddPerception() : number {return this.addPerception};
    public setAddPerception(addPerception:number) : void {this.addPerception=addPerception};

    public getAddEndurance() : number {return this.addEndurance};
    public setAddEndurance(addEndurance:number) : void {this.addEndurance=addEndurance};

    public getAddCharisma() : number {return this.addCharisma};
    public setAddCharisma(addCharisma:number) : void {this.addCharisma=addCharisma};

    public getAddIntelligence() : number {return this.addIntelligence};
    public setAddIntelligence(addIntelligence:number) : void {this.addIntelligence=addIntelligence};

    public getAddAgility() : number {return this.addAgility};
    public setAddAgility(addAgility:number) : void {this.addAgility=addAgility};

    public getAddLuck() : number {return this.addLuck};
    public setAddLuck(addLuck:number) : void {this.addLuck=addLuck};

    public getAddAtkSpd() : number {return this.addAtkSpd};
    public setAddAtkSpd(addAtkSpd:number) : void {this.addAtkSpd=addAtkSpd};

}