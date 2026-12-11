//NIE MAM POJĘCIA CZY TO BĘDZIE DZIAŁAĆ, ALE NIE JESTEM W STANIE PRACOWAĆ NAD TYM TERAZ I NIE WIEM CO ROBIĆ

import { Item } from "./item.ts";

export type MixtureType="HEAL" | "POISON" | "CLEAR" | "DAMAGE" | "STRENGTH" | "WEAKNESS";
export type EffectDurationType = "INSTANT" | "OVER_TIME";

class Potion extends Item{
    
    private potionType:MixtureType;
    private potionValue:number;
    private durationType: EffectDurationType;
    private remainingRounds: number;

    constructor(id:number, name:string, amount:number, potionType:MixtureType, potionValue: number, durationType: EffectDurationType = "INSTANT", remainingRounds: number = 1){
        super(id, name, amount);
        this.potionType=potionType;
        this.potionValue=potionValue;
        this.durationType=durationType;
        this.remainingRounds=remainingRounds;
    }

    public getType() : MixtureType {return this.potionType}
    public setType(potionType:MixtureType) : void {this.potionType=potionType}

    public getPotionValue() : number {return this.potionValue}
    public setPotionValue(potionValue:number) : void {this.potionValue=potionValue}

    public getDurationType(): EffectDurationType { return this.durationType }
    public setDurationType(durationType: EffectDurationType): void { this.durationType = durationType }

    public getRemainingRounds(): number { return this.remainingRounds; }
    public setRemainingRounds(remainingRounds: number): void { this.remainingRounds = remainingRounds }

    public tickRound(): boolean {
        if (this.durationType === "OVER_TIME" && this.remainingRounds > 0) {
            this.remainingRounds--;
            return true;
        }
        return false;
    }

}