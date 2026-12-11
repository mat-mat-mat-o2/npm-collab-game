import { Weapon } from "./weapon.ts";

class Spell extends Weapon{
    private manaCost:number;
    private effectName?:string;
    private effectDmg?:number;
    private effectDutarion?:number;
    private effectChance?:number;

    constructor(id:number, name:string, weaponDmg:number, range:number, manaCost:number, atkSPeed:number, effectName:string, effectDmg:number, effectDuration:number, effectChance:number){
        super(id, name, weaponDmg, range, atkSPeed);
        this.manaCost=manaCost;
        this.effectName=effectName;
        this.effectDmg=effectDmg;
        this.effectDutarion=effectDuration;
        this.effectChance=effectChance;
    }

    public getManaCost() : number {return this.manaCost}
    public setManaCost(manaCost:number) : void {this.manaCost=manaCost}

    public getEffectName() : string | undefined {return this.effectName}
    public setEffectName(effectName:string) : void {this.effectName=effectName}

    public getEffectDmg() : number | undefined {return this.effectDmg}
    public setEffectDmg(effectDmg:number) : void {this.effectDmg=effectDmg}

    public getEffectDutarion() : number | undefined {return this.effectDutarion}
    public setEffectDutarion(effectDutarion:number) : void {this.effectDutarion=effectDutarion}

    public getEffectChance() : number | undefined {return this.effectChance}
    public setEffectChance(effectChance:number) : void {this.effectChance=effectChance}

}