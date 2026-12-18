// Saúde da conta: junta num lugar só o que protege a conta (backup do histórico, proteção dos dados, 2 passos, frase-senha e aparelhos).
// Parte pura (testada em Node): recebe o estado de cada coisa e devolve a lista de itens, a pontuação e os textos. O app só desenha.
import { textoBackup, diasDesde, DIAS_SEM_BACKUP } from "./dados-locais.js?v=60ecf17bac";

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

// estado: ok (em ordem) | falta (precisa de ação) | aten (em ordem, mas está ficando velho) | neutro (não dá para saber; não entra na conta)
export function itensSaude({ doisPassos, backupMs, mensagens, protecao, temBackupChave, aparelhos, agora = Date.now() }) {
  const itens = [];
  const dias = diasDesde(backupMs, agora);
  if (!mensagens) itens.push({ id: "backup", titulo: "Backup do histórico", texto: "Ainda não há histórico neste aparelho para guardar.", estado: "ok" });
  else if (dias === null) itens.push({ id: "backup", titulo: "Backup do histórico", texto: "Nunca foi feito. Se este aparelho perder os dados, as conversas somem.", estado: "falta", acao: { id: "backup", rotulo: "Fazer" } });
  else if (dias > DIAS_SEM_BACKUP) itens.push({ id: "backup", titulo: "Backup do histórico", texto: `${textoBackup(backupMs, agora)} Já passou de ${DIAS_SEM_BACKUP} dias: vale fazer outro.`, estado: "aten", acao: { id: "backup", rotulo: "Fazer" } });
  else itens.push({ id: "backup", titulo: "Backup do histórico", texto: textoBackup(backupMs, agora), estado: "ok" });

  if (protecao === "ativa") itens.push({ id: "protecao", titulo: "Proteção dos dados", texto: "O navegador não apaga o Lacre sozinho.", estado: "ok" });
  else if (protecao === "nao-garantida") itens.push({ id: "protecao", titulo: "Proteção dos dados", texto: "Se faltar espaço, o navegador pode apagar o histórico e a chave deste aparelho.", estado: "falta", acao: { id: "protecao", rotulo: "Pedir" } });
  else itens.push({ id: "protecao", titulo: "Proteção dos dados", texto: "Este navegador não informa isso. O backup do histórico é a sua garantia.", estado: "neutro" });

  itens.push(doisPassos
    ? { id: "2fa", titulo: "Verificação em dois passos", texto: "Ativada", estado: "ok" }
    : { id: "2fa", titulo: "Verificação em dois passos", texto: "Desativada. Ela impede que entrem na sua conta só com a senha.", estado: "falta", acao: { id: "2fa", rotulo: "Ativar" } });

  if (temBackupChave === true) itens.push({ id: "frase", titulo: "Frase-senha", texto: "Definida e com backup da chave.", estado: "ok" });
  else if (temBackupChave === false) itens.push({ id: "frase", titulo: "Frase-senha", texto: "Sem backup da chave: se você trocar de aparelho, as mensagens não voltam.", estado: "falta", acao: { id: "frase", rotulo: "Criar" } });
  else itens.push({ id: "frase", titulo: "Frase-senha", texto: "Não consegui conferir agora.", estado: "neutro" });

  const total = Number(aparelhos?.total) || 0, pend = Number(aparelhos?.pendentes) || 0;
  if (pend > 0) itens.push({ id: "aparelhos", titulo: "Aparelhos conectados", texto: `${plural(pend, "aparelho novo pede", "aparelhos novos pedem")} permissão para entrar. Confira se foi você.`, estado: "falta", acao: { id: "aparelhos", rotulo: "Ver" } });
  else itens.push({ id: "aparelhos", titulo: "Aparelhos conectados", texto: total ? plural(total, "aparelho, nenhum esperando permissão", "aparelhos, nenhum esperando permissão") : "Nenhum outro aparelho esperando permissão.", estado: "ok", acao: { id: "aparelhos", rotulo: "Ver", leve: true } });
  return itens;
}

// "4/5": o que está em ordem, do que dá para saber (os "neutros" ficam de fora). "aten" não conta como em ordem.
export function pontuacao(itens) {
  const conta = itens.filter((i) => i.estado !== "neutro"), ok = conta.filter((i) => i.estado === "ok").length, total = conta.length, faltam = total - ok;
  const frase = faltam === 0 ? "Tudo em ordem." : faltam === 1 ? "Falta só um passo para a sua conta ficar em ordem." : `Faltam ${faltam} passos para a sua conta ficar em ordem.`;
  return { ok, total, faltam, frase, graus: total ? Math.round((ok / total) * 360) : 360, emOrdem: faltam === 0 };
}

// Linha curta embaixo do item do menu da conta ("● falta 1 passo"); vazia quando está tudo em ordem.
export const avisoMenu = (p) => (p.faltam > 0 ? `● ${p.faltam === 1 ? "falta 1 passo" : `faltam ${p.faltam} passos`}` : "");
