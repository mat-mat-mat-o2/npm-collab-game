class item{
    private id:number;
    private name:string;
    
    constructor(id:number, name:string)
    {
        this.id=id;
        this.name=name;
    }
}

class weapon extends item{
    private addDmg:number;
    
    constructor(id:number, name:string, addDmg:number){
        super(id, name);
        this.addDmg=addDmg;
    }
}

class rangedWeapon extends weapon{
    private range:number;
    
    constructor(id:number, name:string, addDmg:number, range:number){
        super(id, name, addDmg);
        this.range=range;
    }
}

class spell{
    
}

class accessories extends item{
    private addHp:number;
    private addMana:number;
    private addDefense:number;
    
    private addStrength:number;
    private addPerception:number;
    private addEndurance:number;
    private addCharisma:number;
    private addIntelligence:number;
    private addAgility:number;
    private addLuck:number;

    constructor(id:number, name:string, addHp:number, addMana:number, addDefense:number, addStrength:number, addPerception:number, addEndurance:number, addCharisma:number, addIntelligence:number, addAgility:number, addLuck:number)
    {
        super(id, name);
        this.addHp=addHp;
        this.addMana=addMana;
        this.addDefense=addDefense;
        this.addStrength=addStrength;
        this.addPerception=addPerception;
        this.addEndurance=addEndurance;
        this.addCharisma=addCharisma;
        this.addIntelligence=addIntelligence;
        this.addAgility=addAgility;
        this.addLuck=addLuck;
    }

}