let n_organs = 0;
let organs = []; //matrix
let def = "N/A";

const OrganType = Object.freeze({
    EXTRA: 0,
    TASK: 1,
    DIAGRAM: 2,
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
                        new Diagram(...instruction.args[1]);
                    break;
                }
            break;
            case Instruction.READ:
                let data = undefined;
                switch(instruction.args[0]) {
                    case OrganType.EXTRA:
                        data = organs.filter((organ)=> organ.id === instruction.args[1].id || organ.type === instruction.args[1].type || organ.content === instruction.args[1].content);
                    break;
                    case OrganType.TASK:
                        data = organs.filter((organ)=> organ.id === instruction.args[1].id || organ.body === instruction.args[1].body || organ.level === instruction.args[1].level || organ.chrono === instruction.args[1].chrono);
                    break;
                    case OrganType.DIAGRAM:
                        data = organs.filter((organ)=> organ.id === instruction.args[1].id);
                    break;
                }
                owner.memory.push(...data);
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
        this.#id = n_organs++; organs.push(this);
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
        this.#id = n_organs++; organs.push(this);
        this.body = body;
        this.level = level;
        this.chrono = chrono;
        this.#program = [];
        this.#pc = 0;
        this.memory = [];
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
        this.#id = n_organs++; organs.push(this);
        this.#elements = {};
    }

    get id() {
        return this.#id;
    }

    addElement(element) {
        this.#elements[element.id] = element;
        return element.id;
    }
    removeElement(id) {
        delete this.#elements[id];
    }
}