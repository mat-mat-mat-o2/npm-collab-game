import { Weapon } from "./weapon.ts";

class Spell extends Weapon{
    private manaCost:number;

    constructor(id:number, name:string, weaponDmg:number, range:number, manaCost:number, atkSPeed:number){
        super(id, name, weaponDmg, range, atkSPeed);
        this.manaCost=manaCost;
    }

}