export class SPECIAL{
    private strength:number;
    private perception:number;
    private endurance:number;
    private charisma:number;
    private intelligence:number;
    private agility:number;
    private luck:number;

    constructor(strength:number,perception:number,endurance:number,charisma:number,intelligence:number,agility:number,luck:number){
        this.strength=strength;
        this.perception=perception;
        this.endurance=endurance;
        this.charisma=charisma;
        this.intelligence=intelligence;
        this.agility=agility;
        this.luck=luck;
    }

    public getStrength() : number {return this.strength};
    public setStrength(strength:number) : void {this.strength=strength};

    public getPerception() : number {return this.perception};
    public setPerception(perception:number) : void {this.perception=perception};

    public getEndurance() : number {return this.endurance};
    public setEndurance(endurance:number) : void {this.endurance=endurance};

    public getCharisma() : number {return this.charisma};
    public setCharisma(charisma:number) : void {this.charisma=charisma};

    public getIntelligence() : number {return this.intelligence};
    public setIntelligence(intelligence:number) : void {this.intelligence=intelligence};

    public getAgility() : number {return this.agility};
    public setAgility(agility:number) : void {this.agility=agility};

    public getLuck() : number {return this.luck};
    public setLuck(luck:number) : void {this.luck=luck};
}