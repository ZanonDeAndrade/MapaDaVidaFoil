"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.MinhaVida = void 0;
// Pessoa.ts
var EventoDeVida_1 = require("./EventoDeVida");
var chalk_1 = require("chalk");
var boxen_1 = require("boxen");
var SerHumano = /** @class */ (function () {
    function SerHumano(nome, dataNascimento) {
        this.mapaDaVida = [];
        this.nome = nome;
        this.dataNascimento = dataNascimento;
        // Título de nascimento com fundo verde
        console.log(chalk_1.default.bgGreen.bold(" [".concat(dataNascimento.toLocaleDateString(), "] Um novo ser nasce: ").concat(this.nome, "! Objeto criado. ")));
    }
    SerHumano.prototype.adicionarEvento = function (evento) {
        this.mapaDaVida.push(evento);
        // Título do evento com cor magenta
        console.log(chalk_1.default.magenta('\n✨ EVOLUÇÃO! Um novo evento foi adicionado:'));
        evento.exibir();
    };
    SerHumano.prototype.getNome = function () {
        return this.nome;
    };
    SerHumano.prototype.getIdadeAtual = function () {
        var hoje = new Date("2025-09-03");
        var idade = hoje.getFullYear() - this.dataNascimento.getFullYear();
        var m = hoje.getMonth() - this.dataNascimento.getMonth();
        if (m < 0 || (m === 0 && hoje.getDate() < this.dataNascimento.getDate())) {
            idade--;
        }
        return idade;
    };
    SerHumano.prototype.exibirMapaDaVida = function () {
        var titulo = chalk_1.default.white.bold("--- Mapa da Vida de ".concat(this.nome, " (").concat(this.getIdadeAtual(), " anos) ---"));
        // Criando uma string com todos os eventos para colocar dentro da caixa
        var conteudo = '';
        for (var _i = 0, _a = this.mapaDaVida; _i < _a.length; _i++) {
            var evento = _a[_i];
            // recriando a exibição para funcionar dentro do boxen
            conteudo += "  -> ".concat(chalk_1.default.yellow.bold("(".concat(evento.ano, ")")), " ").concat(chalk_1.default.cyan(evento.titulo), ": ").concat(evento.descricao, ". ").concat(chalk_1.default.italic.gray("Impacto: ".concat(evento.impacto)), "\n");
        }
        // Usando boxen para criar a caixa
        console.log((0, boxen_1.default)(conteudo.trim(), {
            title: titulo,
            padding: 1,
            margin: 1,
            borderStyle: 'double',
            borderColor: 'green',
            titleAlignment: 'center'
        }));
    };
    SerHumano.prototype.destroy = function () {
        // Mensagem de fim com fundo vermelho
        console.log(chalk_1.default.bgRed.bold("\n [".concat(new Date().toLocaleDateString(), "] O ciclo de vida do objeto ").concat(this.nome, " se encerra aqui para esta simula\u00E7\u00E3o. ")));
    };
    return SerHumano;
}());
var Bebe = /** @class */ (function (_super) {
    __extends(Bebe, _super);
    function Bebe() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Bebe.prototype.viver = function () {
        console.log(chalk_1.default.green.inverse('\n--- Fase: Bebê ---'));
        console.log("".concat(this.nome, " est\u00E1 aprendendo o b\u00E1sico do mundo: comer, dormir e chorar."));
    };
    return Bebe;
}(SerHumano));
var Crianca = /** @class */ (function (_super) {
    __extends(Crianca, _super);
    function Crianca() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Crianca.prototype.viver = function () {
        console.log(chalk_1.default.yellow.inverse('\n--- Fase: Criança ---'));
        console.log("".concat(this.nome, " agora explora o mundo, brinca e come\u00E7a a formar la\u00E7os sociais."));
    };
    return Crianca;
}(Bebe));
var Adolescente = /** @class */ (function (_super) {
    __extends(Adolescente, _super);
    function Adolescente() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Adolescente.prototype.viver = function () {
        console.log(chalk_1.default.blue.inverse('\n--- Fase: Adolescente ---'));
        console.log("".concat(this.nome, " busca por identidade, lida com novas responsabilidades e mudan\u00E7as."));
    };
    return Adolescente;
}(Crianca));
var Adulto = /** @class */ (function (_super) {
    __extends(Adulto, _super);
    function Adulto() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.profissao = "Estudante de Análise e Desenvolvimento de Sistemas";
        return _this;
    }
    Adulto.prototype.viver = function () {
        console.log(chalk_1.default.red.inverse('\n--- Fase: Adulto ---'));
        console.log("".concat(this.nome, " enfrenta os desafios da vida adulta, focando em ").concat(chalk_1.default.bold(this.profissao), "."));
    };
    Adulto.prototype.mudarProfissao = function (novaProfissao) {
        var impacto = "Mudan\u00E7a de carreira e foco profissional.";
        this.adicionarEvento(new EventoDeVida_1.EventoDeVida(new Date().getFullYear(), "Transição de Carreira", "Iniciou a jornada como ".concat(novaProfissao), impacto));
        this.profissao = novaProfissao;
    };
    return Adulto;
}(Adolescente));
// Classe principal para simular a vida
var MinhaVida = /** @class */ (function () {
    function MinhaVida() {
    }
    MinhaVida.main = function () {
        var eu = new Adulto("Seu Nome Completo", new Date("2000-01-15"));
        eu.viver();
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2001, "Primeiros Passos", "Comecei a andar, explorando a casa.", "Desenvolvimento motor."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2006, "Início da Vida Escolar", "Entrei para a primeira série.", "Socialização e aprendizado."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2015, "A Paixão pela Tecnologia", "Ganhei meu primeiro PC e comecei a programar.", "Descoberta de uma vocação."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2018, "Formatura no Ensino Médio", "Conclusão de um ciclo e decisão pela área de TI.", "Amadurecimento."));
        eu.adicionarEvento(new EventoDeVida_1.EventoDeVida(2023, "Ingresso na Faculdade", "Iniciei o curso de ADS.", "Compromisso com a carreira."));
        // Exibindo o mapa da vida estilizado
        // O método exibirMapaDaVida agora usa boxen e já é estilizado
        eu.exibirMapaDaVida();
        eu.destroy();
    };
    return MinhaVida;
}());
exports.MinhaVida = MinhaVida;
