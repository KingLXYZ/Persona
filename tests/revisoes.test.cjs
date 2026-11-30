const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ler = nome => fs.readFileSync(path.join(__dirname, "..", nome), "utf8");
const revisoes = ler("persona-revisoes.js");
const jornada = ler("minha-jornada.js");

test("revisao global atual permanece 2 e independente das revisoes individuais", () => {
  const contexto = vm.createContext({ window: {} });
  vm.runInContext(revisoes, contexto);
  vm.runInContext(ler("quiz-perguntas.js"), contexto);
  const { PersonaRevisoes, PersonaQuizDados } = contexto.window;
  assert.equal(PersonaRevisoes.instrumentoAtual, 2);
  assert.ok(Object.isFrozen(PersonaRevisoes));
  assert.equal(PersonaQuizDados.perguntas.length, 30);
  assert.ok(PersonaQuizDados.perguntas.every(p => p.revisao === 2));
});

test("modulo compartilhado carrega antes de cada consumidor", () => {
  for (const [pagina, consumidor] of [
    ["quiz.html", "quiz-v3.js"], ["resultado.html", "resultado-v3.js"],
    ["minha-jornada.html", "minha-jornada.js"]
  ]) {
    const html = ler(pagina);
    const scripts = [...html.matchAll(/<script src="([^"]+)" defer><\/script>/g)].map(m => m[1].split("?")[0]);
    assert.equal(scripts.filter(s => s === "persona-revisoes.js").length, 1);
    assert.ok(scripts.indexOf(consumidor) > scripts.indexOf("persona-revisoes.js"), pagina);
  }
});

function historico(semRevisoes) {
  const no = () => ({
    children: [], attributes: {}, style: {},
    append(...filhos) { this.children.push(...filhos); },
    appendChild(filho) { this.children.push(filho); },
    replaceChildren(...filhos) { this.children = filhos; },
    setAttribute(nome, valor) { this.attributes[nome] = String(valor); },
    addEventListener() {}
  });
  const elementos = Object.fromEntries(["journey-list", "journey-count", "journey-message"].map(id => [id, no()]));
  const pontuacoes = { social: 50, cognitiva: 50, decisoria: 50, organizacional: 50, comportamental: 50 };
  const registros = [2, 1, undefined].map((revisaoInstrumento, i) => ({
    id: "registro-" + i, versao: 3, revisaoInstrumento, pontuacoes, salvoEm: "2026-11-30T12:00:00Z"
  }));
  const window = { PersonaHistorico: { listar: () => registros } };
  const document = {
    addEventListener(evento, callback) { callback(); },
    getElementById(id) { return elementos[id] || null; },
    createElement: no
  };
  const contexto = vm.createContext({ window, document });
  if (!semRevisoes) vm.runInContext(revisoes, contexto);
  vm.runInContext(jornada, contexto);
  return elementos["journey-list"].children.map(cartao => JSON.stringify(cartao));
}

test("historico diferencia revisao atual, anterior e desconhecida", () => {
  const [atual, anterior, desconhecida] = historico(false);
  assert.match(atual, /em uma escala de/);
  assert.doesNotMatch(atual, /estrutura original não pôde ser identificada/);
  for (const cartao of [anterior, desconhecida]) {
    assert.match(cartao, /estrutura original não pôde ser identificada/);
    assert.doesNotMatch(cartao, /em uma escala de/);
  }
});

test("historico sem modulo preserva pontuacoes sem classifica-las como atuais", () => {
  for (const cartao of historico(true)) {
    assert.match(cartao, /Não foi possível verificar a revisão/);
    assert.match(cartao, /"aria-valuenow":"50"/);
    assert.doesNotMatch(cartao, /em uma escala de/);
  }
});
