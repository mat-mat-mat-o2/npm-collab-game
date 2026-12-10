import {Item} from "./item.ts";

export class Weapon extends Item{
    private weaponDmg:number;
    private atkSpeed:number;
    private range:number;
    
    constructor(id:number, name:string, weaponDmg:number, range:number, atkSPeed:number,){
        super(id, name);
        this.weaponDmg=weaponDmg;
        this.range=range;
        this.atkSpeed=atkSPeed;
    }
    public getWeaponDmg() : number {return this.weaponDmg};
    public setWeaponDmg(weaponDmg:number) : void {this.weaponDmg=weaponDmg};

    public getAtkSpeed() : number {return this.atkSpeed};
    public setAtkSpeed(atkSpeed:number) : void {this.atkSpeed=atkSpeed};

    public getRange() : number {return this.range};
    public setRange(range:number) : void {this.range=range};
}

