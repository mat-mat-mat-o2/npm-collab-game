import { Weapon, weaponType } from "./weapon.ts";
import { EffectDurationType } from "./potions.ts";

export type Effect={
    effectName:string;
    effectDmg:number;
    effectDurationType:EffectDurationType;
    effectDuration:number;
    effectChance:number;
}

class Spell extends Weapon{
    private manaCost:number;
    private effect?:Effect;

    constructor(id:number, name:string, amount:number, weaponDmg:number, range:number, manaCost:number, atkSPeed:number, wpnType:weaponType, effect:Effect){
        super(id, name, amount, weaponDmg, range, atkSPeed, wpnType);
        this.manaCost=manaCost;
        this.effect=effect;
    }

    public getManaCost() : number {return this.manaCost}
    public setManaCost(manaCost:number) : void {this.manaCost=manaCost}

    public getEffect() : Effect | undefined {return this.effect}
    public setEffect(effect:Effect) : void {this.effect=effect}

}