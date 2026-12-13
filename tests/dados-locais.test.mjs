import test from "node:test";
import assert from "node:assert/strict";
import { estadoProtecao, dicaProtecaoNegada, diasDesde, textoBackup, deveLembrarBackup, deveAvisarAparelhoNovo, TEXTO_APARELHO_NOVO, DIAS_SEM_BACKUP, MIN_MSGS_LEMBRETE, DIAS_ENTRE_LEMBRETES } from "../dados-locais.js";

const DIA = 86400000, AGORA = Date.UTC(2026, 11, 13);
test("estadoProtecao: ativa, não garantida e indisponível", () => {
  assert.equal(estadoProtecao({ suportado: true, persistido: true }).estado, "ativa"); const n = estadoProtecao({ suportado: true, persistido: false }); assert.equal(n.estado, "nao-garantida"); assert.match(n.texto, /apagar os dados do Lacre/); assert.match(n.texto, /tela inicial/);
  assert.equal(estadoProtecao({ suportado: false }).estado, "indisponivel"); assert.match(dicaProtecaoNegada, /backup/);
});
test("dias e texto do backup", () => {
  assert.equal(diasDesde(AGORA - 3 * DIA, AGORA), 3); assert.equal(diasDesde(AGORA, AGORA), 0); assert.equal(diasDesde(null, AGORA), null); assert.equal(diasDesde("x", AGORA), null); assert.equal(diasDesde(AGORA + DIA, AGORA), 0);
  assert.equal(textoBackup(null, AGORA), "Nunca foi feito"); assert.equal(textoBackup(AGORA - 3600000, AGORA), "Feito hoje"); assert.equal(textoBackup(AGORA - DIA, AGORA), "Feito ontem"); assert.equal(textoBackup(AGORA - 12 * DIA, AGORA), "Feito há 12 dias");
});
test("lembrete de backup: só com bastante histórico, sem backup recente e sem lembrar demais", () => {
  const base = { mensagens: MIN_MSGS_LEMBRETE, ultimoBackupMs: null, ultimoLembreteMs: null, agora: AGORA };
  assert.equal(deveLembrarBackup(base), true, "nunca fez backup e tem histórico");
  assert.equal(deveLembrarBackup({ ...base, mensagens: MIN_MSGS_LEMBRETE - 1 }), false, "pouco histórico não incomoda");
  assert.equal(deveLembrarBackup({ ...base, ultimoBackupMs: AGORA - (DIAS_SEM_BACKUP - 1) * DIA }), false, "backup recente");
  assert.equal(deveLembrarBackup({ ...base, ultimoBackupMs: AGORA - DIAS_SEM_BACKUP * DIA }), true, "backup velho");
  assert.equal(deveLembrarBackup({ ...base, ultimoLembreteMs: AGORA - (DIAS_ENTRE_LEMBRETES - 1) * DIA }), false, "lembrou há pouco");
  assert.equal(deveLembrarBackup({ ...base, ultimoLembreteMs: AGORA - DIAS_ENTRE_LEMBRETES * DIA }), true);
});
test("aparelho novo: só aviso se está aprovado, sem histórico aqui e existe um aparelho aprovado mais antigo; uma vez só", () => {
  const velho = { estado: "aprovado", atual: false, criado_em: "2026-11-12T19:06:48Z" }, eu = { estado: "aprovado", atual: true, criado_em: "2026-12-13T00:18:40Z" };
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: [velho, eu], jaAvisado: false }), true);
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: [velho, eu], jaAvisado: true }), false, "já avisou");
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 5, lista: [velho, eu], jaAvisado: false }), false, "tem histórico aqui");
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: [eu], jaAvisado: false }), false, "único aparelho: nada a trazer");
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: [{ ...velho, atual: true }, { ...eu, atual: false }], jaAvisado: false }), false, "este é o MAIS antigo: o histórico estaria aqui");
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: [{ ...velho, estado: "pendente" }, eu], jaAvisado: false }), false, "o outro ainda não foi aprovado");
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: [velho, { ...eu, estado: "pendente" }], jaAvisado: false }), false, "este ainda é pendente");
  assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: [velho, { ...eu, criado_em: "lixo" }], jaAvisado: false }), false); assert.equal(deveAvisarAparelhoNovo({ mensagensLocais: 0, lista: null, jaAvisado: false }), false);
  assert.match(TEXTO_APARELHO_NOVO, /Exportar histórico[\s\S]*Importar histórico/);
});
