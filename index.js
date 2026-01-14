class Heroi {
    constructor(name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    }

    atacar() {
        let ataque = "um ataque desconhecido";

        if (this.type === "mago") {
            ataque = "magia";
        } else if (this.type === "guerreiro") {
            ataque = "espada";
        } else if (this.type === "monge") {
            ataque = "artes marciais";
        } else if (this.type === "ninja") {
            ataque = "shuriken";
        } 

        console.log(`O ${this.type} atacou usando ${ataque}.`);
    }
};

const heroi0 = new Heroi("Naruto", 16, "ninja")

heroi0.atacar();