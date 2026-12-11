import { Weapon, weaponType } from "./weapon.ts";

class RangedWeapon extends Weapon{
    private ammoType:string;
    private ammoCost:number;

    constructor(id:number, name:string, amount:number, weaponDmg:number, range:number, atkSPeed:number, ammoType:string, wpnType:weaponType, ammoCost:number){
        super(id, name, amount, weaponDmg, range, atkSPeed, wpnType);
        this.ammoType=ammoType;
        this.ammoCost=ammoCost;
    }

    public getAmmoType() : string {return this.ammoType}
    public setAmmoType(ammoType:string) : void {this.ammoType=ammoType}

    public getAmmoCost() : number {return this.ammoCost}
    public setAmmoCost(ammoCost:number) : void {this.ammoCost=ammoCost}
    
}