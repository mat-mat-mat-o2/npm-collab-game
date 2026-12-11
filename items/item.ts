export class Item{
    private id:number;
    private name:string;
    private amount:number;
    
    constructor(id:number, name:string, amount:number)
    {
        this.id=id;
        this.name=name;
        this.amount=amount;
    }

    public getId() : number {return this.id}
    public setId(id:number) : void {this.id=id}

    public getName() : string {return this.name}
    public setName(name:string) : void {this.name=name}

    public getAmount() : number {return this.amount}
    public setAmount(amount:number) : void {this.amount=amount}

}