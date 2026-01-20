// Definindo a classe genérica para um herói
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Método para realizar o ataque
    atacar() {
        let ataque;

        // Estrutura de decisão para definir o tipo de ataque
        switch (this.tipo.toLowerCase()) {
            case 'mago':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'um ataque genérico';
        }

        // Saída final conforme o requisito
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando instâncias (objetos) da classe
const magoSupremo = new Heroi("Gandalf", 2000, "mago");
const guerreiroBravo = new Heroi("Aragorn", 87, "guerreiro");
const mestreNinja = new Heroi("Hanzo", 30, "ninja");



// Chamando o método atacar para cada herói
magoSupremo.atacar();    // Saída: o mago atacou usando magia
guerreiroBravo.atacar(); // Saída: o guerreiro atacou usando espada
mestreNinja.atacar();    // Saída: o ninja atacou usando shuriken
