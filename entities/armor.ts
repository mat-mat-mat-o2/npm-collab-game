export class Armor{
    protected id:number;
    protected name:string;
    protected defense:number;

    constructor(id:number,name:string,defense:number){
        this.id=id;
        this.name=name;
        this.defense=defense;
    }

    public getId() : number {return this.id};
    public setId(id:number) : void {this.id=id};

    public getName() : string {return this.name};
    public setName(name:string) : void {this.name=name};

    public getDefense() : number {return this.defense};
    public setDefense(defense:number) : void {this.defense=defense};
    
}
