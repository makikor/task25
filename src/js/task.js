export class Team {
    constructor() {
        this.members = new Set();
    }
    add(member){
        if(!this.members.has(member)){
            this.members.add(member)
        } else throw new Error("Такой объект уже существует в команде");
        
    }
    addAll(...arr){
        for (let item of arr) {
            this.add(item);
        }
    }
    toArray(){
        return Array.from(this.members);
    }
}

