//NIE MAM POJĘCIA CZY TO BĘDZIE DZIAŁAĆ, ALE NIE JESTEM W STANIE PRACOWAĆ NAD TYM TERAZ I NIE WIEM CO ROBIĆ

import { Item } from "./item.ts";

export type mixtureType="HEAL" | "POISON" | "CLEAR" | "DAMAGE" | "STRENGTH" | "WEAKNESS";
export type EffectDuration = "INSTANT" | "OVER_TIME";

class Potion extends Item{
    
    private potionType:mixtureType;
    private potionValue:number;
    private durationType: EffectDuration;
    private remainingRounds: number;

    constructor(id:number, name:string, potionType:mixtureType, potionValue: number, durationType: EffectDuration = "INSTANT", remainingRounds: number = 1){
        super(id, name);
        this.potionType=potionType;
        this.potionValue=potionValue;
        this.durationType=durationType;
        this.remainingRounds=remainingRounds;
    }

    public getType() : mixtureType {return this.potionType}
    public setType(potionType:mixtureType) : void {this.potionType=potionType}

    public getPotionValue() : number {return this.potionValue}
    public setPotionValue(potionValue:number) : void {this.potionValue=potionValue}

    public getDurationType(): EffectDuration { return this.durationType }
    public setDurationType(durationType: EffectDuration): void { this.durationType = durationType }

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