import { Weapon } from "./weapon.ts";

class RangedWeapon extends Weapon{
    private ammoType:string;
    private ammoCost:number;

    constructor(id:number, name:string, weaponDmg:number, range:number, atkSPeed:number, ammoType:string, ammoCost:number){
        super(id, name, weaponDmg, range, atkSPeed);
        this.ammoType=ammoType;
        this.ammoCost=ammoCost;
    }
}