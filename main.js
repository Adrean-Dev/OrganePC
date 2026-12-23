const { app, BrowserWindow } = require('electron');

app.whenReady().then(()=>{
    let win = new BrowserWindow({width:600, height:300});
    win.loadFile("index.html");
});




const CACHE = [];


let n_organs = 0;
let organs = {
};
let def = "N/A";

const OrganType = Object.freeze({
    EXTRA: 0,
    TASK: 1,
    DIAGRAM: 2,
    SCOPE: 3
});

class Instruction {
    static NOP = 0;
    static CREATE = 1;
    static READ = 2;
    static UPDATE = 3;
    static DELETE = 4;
    static RELATE = 5;

    static execute(owner, instruction) {
        switch(instruction.opcode) {
            case Instruction.NOP:
            break;
            case Instruction.CREATE:
                switch(instruction.args[0]) {
                    case OrganType.EXTRA:
                        new Extra(...instruction.args[1]);
                    break;
                    case OrganType.TASK:
                        new Task(...instruction.args[1]);
                    break;
                    case OrganType.DIAGRAM:
                        new Diagram();
                    break;
                    case OrganType.SCOPE:
                        new Scope();
                    break;
                }
            break;
            case Instruction.READ:
                if(typeof(instruction.args[0]) === 'number')
            break;
        }
    }

    constructor(opcode = Instruction.NOP, args = []) {
        this.opcode = opcode;
        this.args = args;
    }
}

class Chrono {
    static modeType = Object.freeze({
        NONE: 0,
        UNIQUE: 1,
        PERSISTENT: 2
    });

    static dateType = Object.freeze({
        TODAY: 0,
        WEEKLY: 1,
        MONTHLY: 2,
        YEARLY: 3
    });

    constructor(mode = Chrono.modeType.NONE, date = Chrono.dateType.TODAY, day = 1, time = 0) {
        this.mode = mode;
        this.date = date;
        this.day = day;
        this.time = time;
    }
}


/*
######
ORGANS
######
*/

class Extra {
    #id;

    static RAW = 0;
    static TEXT = 1;
    static IMAGE = 2;

    constructor(type = Extra.RAW, content = def) {
        this.#id = n_organs++; organs[this.#id] = this;
        this.type = type;
        this.content = content;
    }

    get id() {
        return this.#id;
    }
}

class Task {
    #id; #program; #pc;

    constructor(body=def, level=0, chrono=(new Chrono())) {
        this.#id = n_organs++; organs[this.#id] = this;
        this.body = body;
        this.level = level;
        this.chrono = chrono;
        this.#program = [];
        this.#pc = 0;
    }

    get id() {
        return this.#id;
    }

    addInstruction(instruction) {
        return this.#program.push(instruction)-1;
    }
    addInstruction(instruction, index) {
        this.#program.splice(index, 0, instruction);
        return index;
    }
    removeInstruction() {
        return this.#program.pop();
    }
    removeInstruction(index) {
        return this.#program.splice(index, 1).at(0);
    }
}

class Diagram {
    #id; #elements;

    constructor() {
        this.#id = n_organs++; organs[this.#id] = this;
        this.#elements = {};
    }

    get id() {
        return this.#id;
    }

    addElement(id) {
        this.#elements[id] = id;
        return id;
    }
    hasElement(id) {
        return (id in this.#elements);
    }
    removeElement(id) {
        delete this.#elements[id];
    }
}

class Scope {
    #id; #sector

    constructor() {
        this.#id = n_organs++; organs[this.#id] = this;
        this.#sector = {};
    }

    get id() {
        return this.#id;
    }

    addElement(id) {
        this.#sector[id] = id;
        return id;
    }
    hasElement(id) {
        return (id in this.#sector);
    }
    removeElement(id) {
        delete this.#sector[id];
    }
}