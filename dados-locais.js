// Dados guardados NESTE aparelho: o histórico das conversas e as chaves ficam só aqui (cifrados). O servidor guarda as mensagens, mas cifradas de um jeito que ele mesmo
// não consegue reler, então se o navegador apagar os dados do Lacre, o histórico daquele aparelho só volta de um arquivo de backup ou de outro aparelho da conta.
// Aqui ficam as regras puras (testadas em Node): proteção contra o navegador apagar os dados, lembrete de backup e aviso de aparelho novo.
export const DIAS_SEM_BACKUP = 30; // passou disso sem backup (e com bastante histórico): lembra
export const MIN_MSGS_LEMBRETE = 100; // com pouco histórico não incomoda
export const DIAS_ENTRE_LEMBRETES = 14; // e não lembra mais de uma vez a cada 14 dias
const DIA = 86400000;

// "A proteção está ligada?" (navigator.storage.persisted). Sem proteção, o navegador pode apagar tudo sozinho quando falta espaço no aparelho.
export function estadoProtecao({ suportado, persistido }) {
  if (!suportado) return { estado: "indisponivel", titulo: "Não dá para confirmar", texto: "Este navegador não informa se protege os dados do Lacre. Faça backup do histórico de vez em quando." };
  if (persistido) return { estado: "ativa", titulo: "Ativa", texto: "O navegador não apaga os dados do Lacre sozinho, nem quando falta espaço no aparelho." };
  return { estado: "nao-garantida", titulo: "Não garantida", texto: "Se faltar espaço no aparelho, o navegador pode apagar os dados do Lacre (o histórico e a chave deste aparelho) sem avisar. Para aumentar a proteção, instale o Lacre na tela inicial e ligue as notificações, e faça backup do histórico." };
}
export const dicaProtecaoNegada = "O navegador decidiu não proteger agora. Ele costuma aceitar quando o Lacre está instalado na tela inicial, com as notificações ligadas ou é muito usado. Enquanto isso, faça backup do histórico.";

export const diasDesde = (ms, agora = Date.now()) => (Number.isFinite(Number(ms)) && Number(ms) > 0 ? Math.max(0, Math.floor((agora - Number(ms)) / DIA)) : null);
export function textoBackup(ultimoMs, agora = Date.now()) {
  const d = diasDesde(ultimoMs, agora); if (d === null) return "Nunca foi feito";
  return d === 0 ? "Feito hoje" : d === 1 ? "Feito ontem" : `Feito há ${d} dias`;
}
// Lembrar de fazer backup do histórico?
export function deveLembrarBackup({ mensagens, ultimoBackupMs, ultimoLembreteMs, agora = Date.now() }) {
  if (!(Number(mensagens) >= MIN_MSGS_LEMBRETE)) return false;
  const dB = diasDesde(ultimoBackupMs, agora); if (dB !== null && dB < DIAS_SEM_BACKUP) return false;
  const dL = diasDesde(ultimoLembreteMs, agora); return dL === null || dL >= DIAS_ENTRE_LEMBRETES;
}

// Aparelho novo (ou que perdeu os dados): já aprovado, sem NENHUMA mensagem guardada aqui, e a conta tem outro aparelho aprovado MAIS ANTIGO (onde o histórico deve estar).
// "lista": aparelhos da conta ({ estado, atual, criado_em }); avisa uma vez por aparelho.
export function deveAvisarAparelhoNovo({ mensagensLocais, lista, jaAvisado }) {
  if (jaAvisado || Number(mensagensLocais) > 0) return false;
  const eu = (lista || []).find((a) => a?.atual); if (!eu || eu.estado !== "aprovado") return false;
  const meu = Date.parse(eu.criado_em); if (!Number.isFinite(meu)) return false;
  return (lista || []).some((a) => a && !a.atual && a.estado === "aprovado" && Date.parse(a.criado_em) < meu);
}
export const TEXTO_APARELHO_NOVO = "Este aparelho é novo nesta conta (ou perdeu os dados que guardava aqui). As conversas de antes de agora NÃO aparecem aqui: o Lacre guarda o histórico só nos aparelhos, cifrado, e o servidor não consegue reler mensagens antigas. As novas mensagens chegam normalmente.\n\nPara trazer o que já existe: no aparelho que tem as conversas, vá em Segurança → Exportar histórico; aqui, Segurança → Importar histórico.";
