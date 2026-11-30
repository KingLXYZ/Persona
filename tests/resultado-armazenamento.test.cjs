const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const fonte = fs.readFileSync(path.join(__dirname, "../resultado-v3.js"), "utf8");
const revisoes = fs.readFileSync(path.join(__dirname, "../persona-revisoes.js"), "utf8");
function ambiente(local, sessao, { semRevisoes = false, consulta = "?versao=3" } = {}) {
  const status = { textContent: "" };
  const window = { location: { search: consulta } };
  for (const [tipo, valor] of [["localStorage", local], ["sessionStorage", sessao]]) {
    Object.defineProperty(window, tipo, { get() {
      if (valor instanceof Error) throw valor;
      return valor;
    } });
  }
  const contexto = vm.createContext({ window, URLSearchParams, console,
    document: { getElementById(id) { return id === "result-status" ? status : null; } }
  });
  if (!semRevisoes) vm.runInContext(revisoes, contexto);
  const marcador = '  if (!Number.isInteger(REVISAO_INSTRUMENTO)';
  const pos = fonte.indexOf(marcador);
  assert.ok(pos >= 0);
  vm.runInContext(fonte.slice(0, pos) +
    'globalThis.api = { carregarSessao, carregarSalvo, lerJSON, selecionarResultado };\n' +
    '})();', contexto);
  return { api: contexto.api, status, contexto };
}
const vazio = { getItem() { return null; } };
const bloqueado = new Error("SecurityError");
test("getter de armazenamento bloqueado nao interrompe leitura", () => {
  const e = ambiente(bloqueado, bloqueado);
  assert.equal(e.api.carregarSessao(3), null);
  assert.equal(e.api.carregarSalvo("perfil", [3]), null);
  vm.runInContext(fonte, e.contexto);
  assert.match(e.status.textContent, /restringiu/);
});
test("falha de getItem nao impede acesso ao outro armazenamento", () => {
  const dados = { version: 3, totalPerguntas: 30, historicoId: "teste-1",
    revisaoInstrumento: 2, scores: { social: 50, cognitiva: 50, decisoria: 50, organizacional: 50, comportamental: 50 } };
  const e = ambiente({ getItem() { throw bloqueado; } }, { getItem() { return JSON.stringify(dados); } });
  assert.equal(e.api.carregarSalvo("perfil", [3]), null);
  assert.equal(e.api.carregarSessao(3).revisaoInstrumento, 2);
});
test("JSON invalido nao e confundido com bloqueio de armazenamento", () => {
  const e = ambiente({ getItem() { return "{"; } }, vazio);
  vm.runInContext(fonte, e.contexto);
  assert.match(e.status.textContent, /Nenhum resultado disponível/);
});

test("selecao prioriza formato atual e respeita consultas explicitas", () => {
  const scores = { social: 50, cognitiva: 50, decisoria: 50, organizacional: 50, comportamental: 50 };
  const sessoes = new Map([1, 2, 3].map(v => ["persona_resultado_v" + v,
    JSON.stringify({ version: v, totalPerguntas: v === 1 ? 20 : 30, scores, historicoId: "teste-" + v })]));
  const e = ambiente(vazio, { getItem(k) { return sessoes.get(k) || null; } });
  const atual = { versao: 3, origem: "salvo" };
  const antigo = { versao: 2, origem: "salvo" };
  const selecionar = e.api.selecionarResultado;
  assert.equal(selecionar(null, antigo, atual).versao, 3);
  assert.equal(selecionar("2", antigo, atual).versao, 2);
  assert.equal(selecionar("1", antigo, atual).versao, 1);
  sessoes.delete("persona_resultado_v3");
  assert.equal(selecionar(null, antigo, atual), atual);
  assert.equal(selecionar(null, antigo, null).versao, 2);
  assert.equal(selecionar("3", antigo, null), null);
  sessoes.delete("persona_resultado_v2");
  assert.equal(selecionar("2", antigo, atual), antigo);
  assert.equal(selecionar(null, null, null).versao, 1);
  sessoes.clear();
  assert.equal(selecionar("1", antigo, atual), null);
  assert.equal(selecionar(null, null, null), null);
});

test("revisao indisponivel impede interpretacao e acesso ao armazenamento", () => {
  let leituras = 0;
  const dados = { getItem() { leituras++; return null; } };
  const e = ambiente(dados, dados, { semRevisoes: true });
  assert.doesNotThrow(() => vm.runInContext(fonte, e.contexto));
  assert.match(e.status.textContent, /Não foi possível carregar as informações/);
  assert.equal(leituras, 0);
});

const pontos = valor => ({ social: valor, cognitiva: 50, decisoria: 50, organizacional: 50, comportamental: 50 });

test("perfil salvo solicitado prevalece sobre nova sessao de mesma versao, sem ler a sessao", () => {
  for (const versao of [1, 2, 3]) {
    const salvo = { formato: 1, version: versao, totalPerguntas: versao === 1 ? 20 : 30,
      scores: pontos(25), salvoEm: "2026-11-30T12:00:00.000Z", historicoId: "perfil-A" };
    const sessao = { version: versao, totalPerguntas: salvo.totalPerguntas,
      scores: pontos(75), historicoId: "perfil-B" };
    if (versao === 3) { salvo.revisaoInstrumento = 2; sessao.revisaoInstrumento = 2; }
    let leituras = 0;
    const e = ambiente({ getItem: () => JSON.stringify(salvo) },
      { getItem() { leituras++; return JSON.stringify(sessao); } });
    const a = e.api.carregarSalvo("perfil", [versao]);
    const args = [String(versao), versao < 3 ? a : null, versao === 3 ? a : null];
    const escolhido = e.api.selecionarResultado(...args, "salvo");
    assert.equal(escolhido.historicoId, "perfil-A");
    assert.equal(escolhido.pontuacoes.social, 25);
    assert.equal(escolhido.origem, "salvo");
    assert.equal(leituras, 0);
    const temporario = e.api.selecionarResultado(...args);
    assert.equal(temporario.historicoId, "perfil-B");
    assert.equal(temporario.pontuacoes.social, 75);
    assert.equal(temporario.origem, "sessao");
  }
});

test("pedido de perfil salvo ausente ou de outra versao nao usa a sessao", () => {
  let leituras = 0;
  const sessao = { getItem() { leituras++; throw new Error("sessao nao deveria ser lida"); } };
  const e = ambiente(vazio, sessao);
  const antigo = { versao: 2, origem: "salvo" };
  const atual = { versao: 3, origem: "salvo" };
  const selecionar = e.api.selecionarResultado;
  assert.equal(selecionar("3", antigo, null, "salvo"), null);
  assert.equal(selecionar("1", antigo, atual, "salvo"), null);
  assert.equal(selecionar("9", antigo, atual, "salvo"), null);
  assert.equal(selecionar(null, antigo, atual, "salvo"), atual);
  assert.equal(selecionar(null, antigo, null, "salvo"), antigo);
  assert.equal(leituras, 0);
});

test("pagina informa ausencia de perfil salvo sem substituir por resultado temporario", () => {
  let leituras = 0;
  const e = ambiente(vazio, { getItem() { leituras++; return null; } },
    { consulta: "?versao=3&origem=salvo" });
  vm.runInContext(fonte, e.contexto);
  assert.match(e.status.textContent, /O perfil salvo solicitado não está disponível/);
  assert.equal(leituras, 0);
});

test("Home direciona o botao de perfil salvo a origem correta para os tres formatos", () => {
  const home = fs.readFileSync(path.join(__dirname, "../script.js"), "utf8");
  for (const versao of [1, 2, 3]) {
    const salvo = { formato: 1, version: versao, totalPerguntas: versao === 1 ? 20 : 30,
      scores: pontos(25), salvoEm: "2026-11-30T12:00:00.000Z" };
    const botao = { href: "quiz.html", replaceChildren() {}, replaceWith() {} };
    const document = {
      addEventListener(evento, callback) { callback(); },
      getElementById() { return null; },
      querySelector(seletor) { return seletor === ".hero-content .primary-button" ? botao : null; },
      createElement() { return { setAttribute() {}, append() {} }; },
      createTextNode(texto) { return texto; }
    };
    const chave = versao === 3 ? "persona_perfil_salvo_v3" : "persona_perfil_salvo_v1";
    const localStorage = { getItem(k) { return k === chave ? JSON.stringify(salvo) : null; } };
    vm.runInNewContext(home, { document, window: {}, localStorage });
    assert.equal(botao.href, "resultado.html?versao=" + versao + "&origem=salvo");
  }
});
