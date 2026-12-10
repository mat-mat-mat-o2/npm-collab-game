import {Item} from "./item.ts";

export class Weapon extends Item{
    private addDmg:number;
    
    constructor(id:number, name:string, addDmg:number){
        super(id, name);
        this.addDmg=addDmg;
    }
}

export class RangedWeapon extends Weapon{
    private range:number;
    
    constructor(id:number, name:string, addDmg:number, range:number){
        super(id, name, addDmg);
        this.range=range;
    }
}