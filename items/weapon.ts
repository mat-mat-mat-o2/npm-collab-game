import {Item} from "./item.ts";

export type weaponType = "MELEE" | "RANGED" | "SPELL";

export class Weapon extends Item{
    private weaponDmg:number;
    private atkSpeed:number;
    private range:number;
    private wpnType: weaponType;
    
    constructor(id:number, name:string, amount:number, weaponDmg:number, range:number, atkSpeed:number, wpnType: weaponType){
        super(id, name, amount);
        this.weaponDmg=weaponDmg;
        this.range=range;
        this.atkSpeed=atkSpeed;
        this.wpnType=wpnType;
    }
    public getWeaponDmg() : number {return this.weaponDmg}
    public setWeaponDmg(weaponDmg:number) : void {this.weaponDmg=weaponDmg}

    public getAtkSpeed() : number {return this.atkSpeed}
    public setAtkSpeed(atkSpeed:number) : void {this.atkSpeed=atkSpeed}

    public getRange() : number {return this.range}
    public setRange(range:number) : void {this.range=range}

    public getWpnType() : weaponType {return this.wpnType}
    public setWpnType(wpnType:weaponType) : void {this.wpnType=wpnType}

}

