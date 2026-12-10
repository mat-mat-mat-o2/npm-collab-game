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
}

