import { test } from "node:test";
import assert from "node:assert/strict";
import { itensSaude, pontuacao, avisoMenu } from "../saude.js";

const DIA = 86400000, AGORA = Date.UTC(2026, 11, 18), tudo = { doisPassos: true, backupMs: AGORA - 2 * DIA, mensagens: 500, protecao: "ativa", temBackupChave: true, aparelhos: { total: 2, pendentes: 0 }, agora: AGORA };
const por = (itens, id) => itens.find((i) => i.id === id);

test("tudo em ordem: 5 de 5, sem aviso no menu", () => {
  const it = itensSaude(tudo), p = pontuacao(it); assert.equal(it.length, 5); assert.deepEqual([p.ok, p.total, p.faltam], [5, 5, 0]); assert.equal(p.emOrdem, true); assert.equal(p.frase, "Tudo em ordem."); assert.equal(avisoMenu(p), "");
});
test("nunca fez backup com histórico: falta, com botão Fazer", () => {
  const it = itensSaude({ ...tudo, backupMs: null }), b = por(it, "backup"), p = pontuacao(it);
  assert.equal(b.estado, "falta"); assert.deepEqual(b.acao, { id: "backup", rotulo: "Fazer" }); assert.deepEqual([p.ok, p.total], [4, 5]); assert.equal(p.frase, "Falta só um passo para a sua conta ficar em ordem."); assert.equal(avisoMenu(p), "● falta 1 passo");
});
test("sem mensagens não há o que guardar: o backup conta como em ordem", () => assert.equal(por(itensSaude({ ...tudo, backupMs: null, mensagens: 0 }), "backup").estado, "ok"));
test("backup velho (mais de 30 dias) pede outro e não conta como em ordem", () => {
  const it = itensSaude({ ...tudo, backupMs: AGORA - 45 * DIA }), b = por(it, "backup"); assert.equal(b.estado, "aten"); assert.ok(b.acao); assert.equal(pontuacao(it).ok, 4);
  assert.equal(por(itensSaude({ ...tudo, backupMs: AGORA - 30 * DIA }), "backup").estado, "ok", "30 dias exatos ainda vale");
});
test("proteção: ativa ok, não garantida pede, indisponível não entra na conta", () => {
  assert.equal(por(itensSaude({ ...tudo, protecao: "nao-garantida" }), "protecao").acao.id, "protecao");
  const it = itensSaude({ ...tudo, protecao: "indisponivel" }), p = pontuacao(it); assert.equal(por(it, "protecao").estado, "neutro"); assert.deepEqual([p.ok, p.total], [4, 4]); assert.equal(p.emOrdem, true);
});
test("2 passos desativado e frase-senha sem backup pedem ação; frase não conferida fica de fora", () => {
  const it = itensSaude({ ...tudo, doisPassos: false, temBackupChave: false }), p = pontuacao(it);
  assert.equal(por(it, "2fa").acao.id, "2fa"); assert.equal(por(it, "frase").acao.id, "frase"); assert.deepEqual([p.ok, p.total, p.faltam], [3, 5, 2]); assert.equal(p.frase, "Faltam 2 passos para a sua conta ficar em ordem."); assert.equal(avisoMenu(p), "● faltam 2 passos");
  const n = itensSaude({ ...tudo, temBackupChave: null }); assert.equal(por(n, "frase").estado, "neutro"); assert.equal(pontuacao(n).total, 4);
});
test("aparelho esperando permissão: falta, com texto no singular e no plural", () => {
  const a1 = por(itensSaude({ ...tudo, aparelhos: { total: 3, pendentes: 1 } }), "aparelhos"), a2 = por(itensSaude({ ...tudo, aparelhos: { total: 4, pendentes: 2 } }), "aparelhos");
  assert.equal(a1.estado, "falta"); assert.match(a1.texto, /^1 aparelho novo pede permissão/); assert.match(a2.texto, /^2 aparelhos novos pedem permissão/);
  assert.equal(por(itensSaude(tudo), "aparelhos").acao.leve, true, "em ordem: botão Ver discreto");
});
test("o anel: 0, 4 de 5 e 5 de 5", () => {
  assert.equal(pontuacao(itensSaude({ ...tudo, backupMs: null, doisPassos: false, protecao: "nao-garantida", temBackupChave: false, aparelhos: { total: 1, pendentes: 1 } })).graus, 0);
  assert.equal(pontuacao(itensSaude({ ...tudo, backupMs: null })).graus, 288); assert.equal(pontuacao(itensSaude(tudo)).graus, 360);
});
