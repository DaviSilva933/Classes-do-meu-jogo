// Classe de cada herói de The Boys

class Homelander {
    constructor(idade) {
        this.nome = "Homelander"
        this.tipo = "Vilao" // Poder: laser dos olhos
        this.idade = idade
    }

    atacar() {
        console.log(`${this.nome}, o ${this.tipo}, atacou usando raios de laser`)
    }
}

class BillyButcher {
    constructor(idade) {
        this.nome = "Billy Butcher"
        this.tipo = "Anti-herói" // Poder: força bruta
        this.idade = idade
    }

    atacar() {
        console.log(`${this.nome}, o ${this.tipo}, atacou usando força bruta`)
    }
}

class Kimiko {
    constructor(idade) {
        this.nome = "Kimiko"
        this.tipo = " Anti-heroína" // Poder: combate corpo a corpo
        this.idade = idade
    }

    atacar() {
        console.log(`${this.nome}, o ${this.tipo}, atacou usando combate corpo a corpo`)
    }
}

class BlackNoir {
    constructor(idade) {
        this.nome = "Black Noir"
        this.tipo = "Vilão" // Poder: furtividade e ataques silenciosos
        this.idade = idade
    }

    atacar() {
        console.log(`${this.nome}, o ${this.tipo}, atacou usando movimentos furtivos`)
    }
}

// Criando os heróis
const homelander = new Homelander(40)
const billy = new BillyButcher(45)
const kimiko = new Kimiko(25)
const blackNoir = new BlackNoir(35)

// Todos atacam
homelander.atacar()
billy.atacar()
kimiko.atacar()
blackNoir.atacar()

