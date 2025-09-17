"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventoDeVida = void 0;
// EventoDeVida.ts
var chalk_1 = require("chalk");
var EventoDeVida = /** @class */ (function () {
    function EventoDeVida(ano, titulo, descricao, impacto) {
        this.ano = ano;
        this.titulo = titulo;
        this.descricao = descricao;
        this.impacto = impacto;
    }
    EventoDeVida.prototype.exibir = function () {
        // Usando chalk para colorir a saída do evento
        var textoEvento = "  -> ".concat(chalk_1.default.yellow.bold("(".concat(this.ano, ")")), " ").concat(chalk_1.default.cyan(this.titulo), ": ").concat(this.descricao, ". ").concat(chalk_1.default.italic.gray("Impacto: ".concat(this.impacto)));
        console.log(textoEvento);
    };
    return EventoDeVida;
}());
exports.EventoDeVida = EventoDeVida;
