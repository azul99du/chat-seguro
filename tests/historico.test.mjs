import { test } from "node:test";
import assert from "node:assert/strict";
import { gerarSenha, empacotar, abrir, variantes, validar, separar } from "../historico.js";
const U = "123e4567-e89b-12d3-a456-426614174000", V = "123e4567-e89b-12d3-a456-426614174999", P = "123e4567-e89b-12d3-a456-426614174001";
const TEXTO = "mensagem-secreta-do-teste"; // (comprido de propósito: um texto de 2 letras como "oi" aparece por acaso no arquivo cifrado em ~4% das vezes, e o teste falhava à toa)
const itens = [{ p: P, i: 5, e: { content: { type: "text", text: TEXTO }, at: "2026-01-01T00:00:00Z", mine: true } }];
test("senha gerada: 20 símbolos em grupos, sem repetir entre chamadas", () => {
  const a = gerarSenha(), b = gerarSenha();
  assert.match(a, /^[a-hj-km-np-z2-9]{4}(-[a-hj-km-np-z2-9]{4}){4}$/); assert.notEqual(a, b);
});
test("ida e volta; aceita a senha gerada digitada com espaços/maiúsculas", async () => {
  const s = gerarSenha(), f = await empacotar(U, itens, s);
  assert.deepEqual(await abrir(U, f, s), itens);
  assert.deepEqual(await abrir(U, f, s.toUpperCase().replaceAll("-", " ")), itens);
  assert.ok(!f.includes(TEXTO) && !f.includes(P), "nada legível no arquivo");
});
test("senha errada, outra conta e arquivo alterado são recusados; lixo vira erro de formato", async () => {
  const s = gerarSenha(), f = await empacotar(U, itens, s);
  await assert.rejects(abrir(U, f, "senha-errada-qualquer"), /senha/);
  await assert.rejects(abrir(V, f, s), /senha/);
  const j = JSON.parse(f); j.data = j.data.slice(0, -8) + "AAAAAAA="; await assert.rejects(abrir(U, JSON.stringify(j), s), /senha/);
  for (const ruim of ["", "nao json", "{}", JSON.stringify({ formato: "lacre-historico", v: 2 })]) await assert.rejects(abrir(U, ruim, s), /formato/);
});
test("senha curta não gera arquivo; cada arquivo usa sal/iv novos", async () => {
  await assert.rejects(empacotar(U, itens, "curta"), /curta/);
  const s = gerarSenha(), [a, b] = [JSON.parse(await empacotar(U, itens, s)), JSON.parse(await empacotar(U, itens, s))];
  assert.notEqual(a.salt, b.salt); assert.notEqual(a.data, b.data);
});
test("validar descarta itens malformados", () => {
  const bom = itens[0];
  assert.equal(validar([bom, { p: "x", i: 1, e: {} }, { ...bom, i: -3 }, { ...bom, e: { content: { type: 5 } } }, null]).length, 1);
  assert.throws(() => validar("x"), /formato/);
});
test("variantes da senha", () => assert.deepEqual(variantes(" ABCD EFGH JKMN PQRS TUVW "), ["ABCD EFGH JKMN PQRS TUVW", "abcd-efgh-jkmn-pqrs-tuvw"]));

const ID32 = "0123456789abcdef0123456789abcdef", FIG = { id: ID32, mime: "image/png", w: 120, h: 80, anim: false, t: 1700000000000, u: 0, b: "iVBORw0KGgo=" };
test("o backup também carrega figurinhas: validar aceita as bem formadas, descarta as estragadas e separar divide em mensagens e figurinhas", () => {
  const msg = { p: "11111111-1111-4111-8111-111111111111", i: 7, e: { content: { type: "text", text: "oi" }, at: "2026-12-01T00:00:00Z" } };
  const itens = validar([msg, { f: FIG }, { f: { ...FIG, id: "curto" } }, { f: { ...FIG, mime: "text/html" } }, { f: { ...FIG, w: 0 } }, { f: { ...FIG, b: "" } }, { f: { ...FIG, w: 99999 } }, { f: null }, { f: "x" }]);
  assert.equal(itens.length, 2, "só a mensagem e a figurinha boa");
  const { mensagens, figurinhas } = separar(itens); assert.equal(mensagens.length, 1); assert.equal(figurinhas.length, 1); assert.deepEqual(figurinhas[0], FIG);
  assert.deepEqual(separar([]), { mensagens: [], figurinhas: [] });
});
test("ida e volta: figurinha empacotada com senha volta igual (e o arquivo antigo, só com mensagens, continua abrindo)", async () => {
  const senha = gerarSenha(), uid = "22222222-2222-4222-8222-222222222222", msg = { p: "11111111-1111-4111-8111-111111111111", i: 1, e: { content: { type: "text", text: "a" } } };
  const t1 = await empacotar(uid, [msg, { f: FIG }], senha), r1 = await abrir(uid, t1, senha); assert.equal(r1.length, 2); assert.deepEqual(separar(r1).figurinhas[0], FIG);
  const t2 = await empacotar(uid, [msg], senha), r2 = await abrir(uid, t2, senha); assert.deepEqual(separar(r2), { mensagens: [msg], figurinhas: [] });
});
