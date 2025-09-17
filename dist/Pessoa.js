"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinhaVida = exports.SerHumano = void 0;
// Pessoa.ts
const EventoDeVida_1 = require("./EventoDeVida");
const chalk_1 = __importDefault(require("chalk"));
const boxen_1 = __importDefault(require("boxen"));
class SerHumano {
    constructor(nome) {
        this.mapaDaVida = [];
        this.nome = nome;
    }
    adicionarEvento(evento) {
        this.mapaDaVida.push(evento);
    }
    exibirMapaDaVida() {
        const conteudo = this.mapaDaVida.map(evento => `  -> ${chalk_1.default.yellow.bold(`(${evento.ano})`)} ${chalk_1.default.cyan(evento.titulo)}: ${evento.descricao}`).join('\n\n');
        console.log((0, boxen_1.default)(conteudo, {
            padding: 1,
            margin: 1,
            borderStyle: {
                topLeft: '╔',
                topRight: '╗',
                bottomLeft: '╚',
                bottomRight: '╝',
                horizontal: '═',
                vertical: '║'
            },
            borderColor: 'green'
        }));
    }
}
exports.SerHumano = SerHumano;
// Simulação de uso
class MinhaVida {
    static main() {
        const eu = new SerHumano("Arthur Zanon de Andrade");
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2006, "Primeiros Passos", "No dia do meu aniversário, comecei a andar, explorando a casa."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2008, "Início da Vida Escolar", "Entrei para uma escolinha, que era na casa de uma professora."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2009, "Conheci a praia", "Com 4 para 5 anos, fiz uma viagem com meus avós, onde conheci a praia."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2010, "Colecionei meu primeiro albúm", "Na copa de 2010, completei meu primeiro albúm da copa."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2013, "Viagei de avião", "Viajei de avião pela primeira vez, fui para SP com meus pais"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2014, "Virei irmão mais velho", "Com 9 anos, me tornei irmão mais velho com a chegada da minha irmã."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2016, "Troquei de escola", "A escola que eu estudava fez greve, e meus pais decidiram me trocar de escola."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2019, "Pandemia", "Vivi a pandemia da COVID-19, foi a época que passei a maior parte do tempo em casa jogando"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2021, "Inicio CLT", "Comecei a trabalhar em um escritório de contabilidade"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2022, "Falecimento", "14 de Janeiro, meu vô faleceu de falência cardiorespiratória."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2022, "Formatura", "Final de 2022, me formei no ensino médio."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2023, "Faculdade", "Comecei a faculdade de Sistemas de Informação aqui na AMF"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2023, "Carro", "1 semana antes de fazer 18 anos, comprei meu primeiro carro."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2023, "CNH", "Em julho tirei a minha CNH"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2024, "Namoro", "Conheci uma pessoa incrível, que é minha namorada até hoje."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2024, "Novo emprego", "Pedi demissão do meu antigo emprego e comecei a trabalhar como suporte de TI"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2024, "Novo carro", "Troquei de carro, vendi o meu antigo e comprei um Argo Traking"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2024, "Terceiro emprego", "Comecei a trabalhar na Meta"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2024, "PJTINHA", "Abri meu PJ para prestar serviço como freelancer em desenvolvimento"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2024, "Emagrecimento", "Em janeiro de 2025, comecei o processo de emagrecimento"));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2025, "InovAMF", "Fui convidado para desenvolver um aplicativo, que está no InovAMF"));
        eu.exibirMapaDaVida();
    }
}
exports.MinhaVida = MinhaVida;
