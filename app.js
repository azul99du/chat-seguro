import { createClient } from "./vendor/supabase.js";
import qrcode from "./vendor/qrcode.js";
import { SUPABASE_URL, SUPABASE_KEY } from "./config.js?v=60ecf17bac";
import { initiate, accept, canSend, encrypt as ratchetEncrypt, decrypt as ratchetDecrypt, validHeader, genDH, randomHex, bytes as toBytes, text as toText } from "./ratchet.js?v=60ecf17bac";
import { montarFigurinhas } from "./figurinhas.js?v=60ecf17bac";
import { getBlob, hasBlob, putBlob, delBlob } from "./store.js?v=60ecf17bac";
import { recentesDoHistorico, ultimosDoHistorico, historicoComId, todoHistorico, acharNoHistorico, metaGet, metaPut, usoLocal, limparBlobs, BLOB_MAX, blobsUsados, exportarHistorico, importarHistorico, exportarFigurinhas, importarFigurinhas, commit, getSession, getActive, listSessions, getHistory, getSpks, addSpk, removeSpk, pruneSpks, wipeLocal, withLock } from "./store.js?v=60ecf17bac";
import { citacao, citacaoGrupo, limpaCitacao, exibir, rotulo } from "./reply.js?v=60ecf17bac";
import { comprimirVideo, suportaCompressao } from "./video.js?v=60ecf17bac";
import { acharVideoLink } from "./videolink.js?v=60ecf17bac";
import { rotuloHora, dataCompleta, rotuloNovas, textoNovas, contaOnline } from "./lista.js?v=60ecf17bac";
import { resumoVistos, arcosDoAnel, textoVistos, textoLongoVistos, somarLinha, juntarLeituras, reciboDm, juntarRecibo, Escuta } from "./visto.js?v=60ecf17bac";
import { lerSnapshot, textoDoSnapshot, SNAP_MAX } from "./snapshot.js?v=60ecf17bac";
import { DIAS_TROCA, limpaUsuario, dataLiberada } from "./usuario.js?v=60ecf17bac";
import { PALETA, estilosDaCor, primeiraLivre, corMaisDiferente, nomeDaCor } from "./cores.js?v=60ecf17bac";
import { cargoDe, podeRemover, podeDarCargo, diferencaCargos, limpaFoto, cifrarFoto, abrirFoto as abrirFotoCifrada, partirTexto, mencionados, tokenMencao, sugerirMembros, MAX_MEMBROS, MAX_NOME, ehMid, limpaNome, novaChave, cifrarNome, abrirNome, embrulho, abrirEmbrulho, conteudoBate, lotes, montarGrupos, diferencaMembros, textoAviso, resumoMembros, contagem, corDoAutor } from "./grupo.js?v=60ecf17bac";
import { porDia, publicavel, mesclar, resumir, sequencia, textoSequencia, tempoTexto, somarTela, noGrupoHa, ranking, totalDe, primeiroDia, diaLocal } from "./estatisticas.js?v=60ecf17bac";
import { urlBusca, limpaBusca, janelaDoTrecho, limpaMusica, textoMusica, mmssCurto, combinar, destaque, PAGINA_RESULTADOS, MAX_BUSCA, termosAmpliados, termoTrilha, albumOficial, barrasDeOnda, PADRAO_TRECHO_S, MAX_TRECHO_S, MIN_TRECHO_S } from "./musica.js?v=60ecf17bac";
import { NOVIDADES, limpaVisto, maisNovaId, novosDesde, dataCurta, temasPresentes, filtrar, agruparPorTema } from "./novidades.js?v=60ecf17bac";
import { MAX_SUGESTAO, MAX_POR_DIA, POR_PAGINA, limpaSugestao, restantesHoje, dataCarimbo, corDaNota, limpaSugestoes, erroSugestao } from "./sugestoes.js?v=60ecf17bac";
import { MODELOS, IDS_MODELOS, MODELO_PADRAO, MAX_TRANSCRICAO_S, limpaModelo, mbDoModelo, bytesDoModelo, estimativa, paraMono, limpaTranscricao } from "./transcricao.js?v=60ecf17bac";
import { modeloBaixado, apagarModelo } from "./transcricao-arquivos.js?v=60ecf17bac";
import * as PLM from "./playlist.js?v=60ecf17bac";
import * as FILA from "./fila.js?v=60ecf17bac";
import * as DIG from "./digitando.js?v=60ecf17bac";
import * as POP from "./pop.js?v=60ecf17bac";
import * as BUSCA from "./busca.js?v=60ecf17bac";
import * as EMAIL from "./email.js?v=60ecf17bac";
import * as CONV from "./convite.js?v=60ecf17bac";
import * as RS from "./resumo.js?v=60ecf17bac";
import * as DL from "./dados-locais.js?v=60ecf17bac";
import * as SA from "./saude.js?v=60ecf17bac";
import { detectar as detectarFigurinha } from "./sticker.js?v=60ecf17bac";
import { modeloResumoBaixado, baixarModeloResumo, apagarModeloResumo } from "./resumo-arquivos.js?v=60ecf17bac";
import { criarMotor, sondarYoutube } from "./playlist-motor.js?v=60ecf17bac";
import { ITENS, INFO, TITULOS_LOJA, tituloTexto, estadoDaLoja, silenciadoAte, emDestaque, avisosNovos, erroLoja, eSilenciado, horaFim, atrasoSusto, limpaPendentes, limpaArquivoSusto, MAX_JUMPSCARES, limpaEfeitos, efeitoAtivoDe, mensagemRecente, limpaFundos, fundoEfetivo } from "./loja.js?v=60ecf17bac";
import { ACOES, LOJA, TITULOS, mediaDaLoja, coletaLigada, precoDaLoja, precoEfeito, precoFundo, precoPlaylist, PASSOS_MAX, minutosDoEfeito, regrasVazias, limpaRegras, igualRegras, marcoNovo, ajustaCampo, faixa, frase, fraseTexto, frasesLigadas, previa, textoSelos, saldoLimpo, erroRegras } from "./selos.js?v=60ecf17bac";
import { riscoDeLocal as riscoDe } from "./aparelhos.js?v=60ecf17bac";
import { novoId, idValido, resumo as resumoDisp, textoPendentes, nomeDoAparelho, AVISO_PENDENTE, erroAmigavel as erroDisp, ehRef, chaveSessao, limpaPrekeys, alvosDeEnvio, copiaPropriaValida, lotesDm, faltaMs, textoFalta, AVISO_RECUPERACAO, copiaGrupoValida, lotesGrupo, loteDeOutroAparelho, trabalhosDeEnvio, emLevas } from "./dispositivos.js?v=60ecf17bac";
import { cleanImage, cleanVideo, cleanAudio, somDoVideo, decodificarAudio, trechoPcm, pcm16ParaWav, sealBytes, openBytes } from "./media.js?v=60ecf17bac";
import { gerarSenha, empacotar, abrir as abrirHistorico, separar as separarBackup, MIN_SENHA_ARQUIVO } from "./historico.js?v=60ecf17bac";
import { LADO, CAMINHO_OK, TIPOS_ENTRADA, desenhar, codificar, caminhoNovo } from "./avatar.js?v=60ecf17bac";
import { createKeys, getLocalKeys, encrypt, decrypt, makeBackup, restoreBackup, safetyCode, mesmaChavePublica, fingerprint, deleteLocalKeys } from "./crypto.js?v=60ecf17bac";

const avisoDoLinkEmail = (() => { try { return EMAIL.avisoDoLink(location.hash || location.search); } catch { return null; } })(); // (o link de confirmação do e-mail volta ao site com o resultado no endereço)
let conviteLink = (() => { // link de convite de grupo (#convite=segredo.chave): guardado só nesta aba até a pessoa decidir
  try { const l = CONV.lerLink(location.hash); if (l) { sessionStorage.setItem("lacre:convite", location.hash); history.replaceState(null, "", location.pathname + location.search); return l; } const g = sessionStorage.getItem("lacre:convite"); return g ? CONV.lerLink(g) : null; } catch { return null; }
})();
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = (id) => document.getElementById(id);
const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let me, myKeys, active, ikJwk;
// Frase-senha do backup da chave: é o que um invasor com a senha de login tentaria adivinhar FORA do site, sem limite de tentativas.
const MIN_FRASE = 16;
const fraseFraca = (p) => p.length < MIN_FRASE ? `Use pelo menos ${MIN_FRASE} caracteres.`
  : new Set(p).size < 8 ? "Evite repetir os mesmos caracteres: misture palavras diferentes." : "";
let replyTo = null; // mensagem que estou respondendo: { id, from, kind, text, dur }
const contacts = new Map(); // id -> perfil (conversas a dois)
const grupos = new Map(); // id -> grupo: { id, grupo: true, nome, membros: Map(id -> perfil), admin, gk }
const perfis = new Map(); // id -> perfil de qualquer pessoa conhecida (inclui quem só está num grupo comigo)
const ativ = new Map(); // id da conversa (pessoa ou grupo) -> hora da última atividade: a lista mostra as mais recentes primeiro
const midParaId = new Map(); // grupo aberto: identificador da mensagem (igual para todos) -> id dela neste aparelho
// Lista de conversas: mensagens novas (guardadas neste aparelho, com o id de cada uma para nunca contar duas vezes) e horário da última mensagem
const naoLidas = new Map(); // conversa (pessoa ou grupo) -> ids das mensagens novas
const ultima = new Map(), ultimaCerta = new Set(); // conversa -> hora da última mensagem; "certa" = vista aqui (a do servidor pode ser uma reação, que não dá para distinguir sem decifrar)
const chaveLS = (n) => `lacre:${n}:${me.id}`;
function lerLS(n) { try { return JSON.parse(localStorage.getItem(chaveLS(n)) || "null"); } catch { return null; } }
function gravarLS(n, v) { try { localStorage.setItem(chaveLS(n), JSON.stringify(v)); } catch {} }
const salvaNL = () => gravarLS("nl", Object.fromEntries(naoLidas));
let salvaUltT = 0;
const agendaUlt = () => { clearTimeout(salvaUltT); salvaUltT = setTimeout(() => gravarLS("ult", Object.fromEntries([...ultimaCerta].map((k) => [k, ultima.get(k)]))), 300); };
function carregarLista() {
  const nl = lerLS("nl"); if (nl && typeof nl === "object") for (const [k, v] of Object.entries(nl)) if (Array.isArray(v)) { const ids = v.filter(Number.isSafeInteger).slice(-100); if (ids.length) naoLidas.set(k, ids); }
  const u = lerLS("ult"); if (u && typeof u === "object") for (const [k, v] of Object.entries(u)) if (Number.isFinite(v)) { ultima.set(k, v); ultimaCerta.add(k); }
}
function contarNova(conv, msgId) { const l = naoLidas.get(conv) || []; if (l.includes(msgId)) return; l.push(msgId); naoLidas.set(conv, l.slice(-100)); salvaNL(); agendaSnapshot(); }
function limparNaoLidas(conv) { if (naoLidas.delete(conv)) { salvaNL(); agendaSnapshot(); } }
function marcaUltima(conv, quando) { // uma mensagem que de fato apareceu (ou chegou) aqui
  const t = typeof quando === "number" ? quando : Date.parse(quando); if (!(t > 0)) return;
  if (!ultimaCerta.has(conv)) { ultimaCerta.add(conv); ultima.set(conv, t); } else if (t > ultima.get(conv)) ultima.set(conv, t); else return;
  agendaUlt();
}
function ultimaDoServidor(conv, quando) { const t = Date.parse(quando); if (!ultimaCerta.has(conv) && t > (ultima.get(conv) || 0)) ultima.set(conv, t); }
// o teclado só sobe quando a pessoa toca no campo (celular); no computador, com mouse, o foco continua indo direto para o campo
const focoSeMouse = () => { try { if (matchMedia("(pointer: fine)").matches) $("text").focus({ preventScroll: true }); } catch {} };
let online = new Set(); // ids de quem está online agora
let presCanal = null, digitandoDe = new Map(), digTimer = null, digUltimo = 0, digConv = null, digVerTimer = null; // "digitando…": quem está digitando agora (convId|uid -> {conv, uid, ate}) e o meu próprio aviso
const msgs = new Map(), reactions = new Map(); // mensagens/reações da conversa aberta

// ---------- Diálogos ----------
function ask(title, text, { codigo = false, texto = false, valor = "", max = 0 } = {}) { // texto: campo comum, visível (ex.: nome de grupo); o padrão é campo de senha
  const d = $("ask"), i = $("ask-input");
  $("ask-title").textContent = title; $("ask-text").textContent = text;
  i.type = codigo || texto ? "text" : "password"; i.inputMode = codigo ? "numeric" : "text"; i.autocomplete = codigo ? "one-time-code" : "off";
  codigo ? (i.maxLength = 6) : max ? (i.maxLength = max) : i.removeAttribute("maxlength");
  i.value = valor; d.returnValue = ""; d.showModal(); i.focus();
  return new Promise((res) => { d.onclose = () => res(d.returnValue === "ok" ? i.value : null); });
}
function choose(title, text, options) {
  const d = $("choice"); $("choice-title").textContent = title; $("choice-text").textContent = text;
  $("choice-actions").replaceChildren(...options.map((o) => { const b = el("button", o.cls, o.label); b.value = o.value; return b; }));
  d.returnValue = ""; d.showModal();
  return new Promise((res) => { d.onclose = () => res(d.returnValue || null); });
}
function note(text) {
  $("note-text").textContent = text; $("note").showModal();
  return new Promise((res) => { $("note").onclose = res; });
}

// ---------- Efeito: mensagem chega embaralhada e se decifra ----------
const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789#%&@$*+=?";
const scramble = (t, done) => [...t].map((c, i) => (c === " " || i < done ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
function reveal(el, text, onEnd) {
  if (reduced) { el.textContent = text; onEnd?.(); return; }
  const steps = Math.min(18, Math.max(8, text.length)); let n = 0;
  el.textContent = scramble(text, 0);
  const t = setInterval(() => {
    n++; el.textContent = scramble(text, Math.floor((n / steps) * text.length));
    if (n >= steps) { clearInterval(t); el.textContent = text; onEnd?.(); }
  }, 45);
}

// vitrine da tela de entrada: decifra frases em loop
const demoPhrases = ["chegou aí?", "bora sábado?", "só nós dois lemos isso", "me liga depois"];
(function demo() {
  const el = $("demo-text"), c = $("demo-cipher"); let k = 0;
  const cipherLine = () => Array.from({ length: 34 }, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]).join("");
  const tick = () => {
    const p = demoPhrases[k++ % demoPhrases.length]; c.textContent = cipherLine();
    reveal(el, p, () => setTimeout(tick, 2600));
  };
  if (reduced) { el.textContent = demoPhrases[0]; c.textContent = cipherLine(); } else tick();
})();

// ---------- Entrada / cadastro ----------
let mode = "login";
function setMode(m) {
  mode = m;
  $("tab-login").setAttribute("aria-selected", m === "login");
  $("tab-signup").setAttribute("aria-selected", m === "signup");
  $("username-row").hidden = m !== "signup";
  $("username").required = m === "signup";
  $("auth-submit").textContent = m === "signup" ? "Criar conta" : "Entrar";
  $("password").autocomplete = m === "signup" ? "new-password" : "current-password";
  $("password").minLength = m === "signup" ? 12 : 1; // senha nova: 12+ caracteres; quem já tem senha mais curta ainda consegue entrar
  $("password").placeholder = m === "signup" ? "mínimo 12 caracteres" : "sua senha";
  $("auth-msg").textContent = "";
}
$("tab-login").onclick = () => setMode("login");
$("tab-signup").onclick = () => setMode("signup");

const friendly = (m) => ({
  "Invalid login credentials": "E-mail ou senha incorretos.",
  "User already registered": "Esse e-mail já tem conta. Use a aba Entrar.",
  "Email not confirmed": "Confirme seu e-mail pelo link que enviamos e tente entrar de novo.",
}[m] || (/rate limit|too many/i.test(m) ? "Muitas tentativas seguidas. Espere alguns minutos e tente de novo." : m));

$("auth-form").onsubmit = async (e) => {
  e.preventDefault();
  const msg = (t) => ($("auth-msg").textContent = t);
  const email = $("email").value.trim(), password = $("password").value;
  $("auth-submit").disabled = true; msg("");
  try {
    if (mode === "signup") {
      localStorage.setItem("pending-username", $("username").value.trim().toLowerCase());
      const { data, error } = await sb.auth.signUp({ email, password });
      if (error) { localStorage.removeItem("pending-username"); return msg(friendly(error.message)); }
      if (!data.session) return msg("Conta criada! Confirme o e-mail que enviamos e depois entre.");
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return msg(friendly(error.message));
    }
    await start();
  } finally { $("auth-submit").disabled = false; }
};
$("logout").onclick = async () => {
  const r = await choose("Sair", "Se este aparelho é compartilhado, apague também as chaves dele. Você restaura a chave com a frase-senha, mas o histórico novo (com sigilo futuro) fica só neste aparelho e será apagado de vez.", [
    { label: "Só sair", value: "keep", cls: "primary" },
    { label: "Sair e apagar chaves deste aparelho", value: "wipe", cls: "ghost" },
    { label: "Cancelar", value: "", cls: "ghost" }]);
  if (!r) return;
  try { localStorage.removeItem(chaveSnap(me.id)); } catch {} // a lista guardada para abrir rápido não fica num aparelho que saiu da conta
  await removerRegistroPush(); // este aparelho deixa de receber avisos desta conta
  if (r === "wipe" && me) { const ref = dispResumo.eu?.ref; if (ref) { try { await sb.rpc("remover_dispositivo", { p_ref: ref }); } catch {} } await deleteLocalKeys(me.id); await wipeLocal(me.id); } // apagar as chaves também tira este aparelho da lista da conta
  await sb.auth.signOut({ scope: "local" }); location.reload(); // só ESTE aparelho sai (antes o "Sair" desconectava a conta em todos os aparelhos)
};

// ---------- Início: perfil + chaves ----------
const mostrarLogin = () => { $("abrindo").hidden = true; $("chat").hidden = true; $("auth").hidden = false; };
const mostrarChat = () => { $("abrindo").hidden = true; $("auth").hidden = true; $("chat").hidden = false; $("chat").classList.add("preparando"); }; // "preparando": já aparece, mas só aceita toques quando as chaves e as conversas estiverem prontas
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { mostrarLogin(); if (conviteLink) $("auth-msg").textContent = "Você recebeu um convite para um grupo. Entre ou crie a sua conta para abri-lo."; if (avisoDoLinkEmail) { $("auth-msg").textContent = avisoDoLinkEmail; try { history.replaceState(null, "", location.pathname); } catch {} } return; }
  // com verificação em dois passos, nada abre antes do código (a tela de abertura fica por trás do pedido)
  if (await precisaDoisPassos() && !(await pedirCodigoLogin())) { await sb.auth.signOut({ scope: "local" }); return location.reload(); }
  // já estava logado: vai direto para a lista de contatos (sem piscar a tela de login)
  try { const n = localStorage.getItem("lacre:eu:" + session.user.id); if (n) { $("me").textContent = n; $("nome-txt").textContent = n; $("eu-foto").textContent = n.replace("@", "")[0] || ""; } } catch {}
  mostrarChat();
  pintarListaRapida(session.user.id); // a lista, a foto e os pontos da última vez já aparecem (os dados novos entram em seguida, sem piscar)
  // conferimos no servidor, em segundo plano, se a sessão ainda vale (ex.: a senha foi trocada em outro aparelho)
  sb.auth.getUser().then(({ error }) => { if (error && [401, 403].includes(error.status)) sb.auth.signOut({ scope: "local" }).finally(() => location.reload()); }).catch(() => {});
  const uid = session.user.id;
  let { data: prof, error: perr } = await sb.from("profiles").select("id,username,public_key,avatar").eq("id", uid).maybeSingle();
  // falha de leitura NÃO é "primeiro acesso": nunca gera chave nova nem mexe na identidade local por causa de um erro de rede
  if (perr) { mostrarLogin(); return note("Não consegui carregar seu perfil agora. Verifique a conexão e tente entrar de novo."); }
  myKeys = await getLocalKeys(uid);

  if (!prof) { // primeiro acesso: gera chaves neste aparelho e publica só a chave pública
    const username = localStorage.getItem("pending-username");
    if (!username) { await sb.auth.signOut({ scope: "local" }); mostrarLogin(); return note("Não achamos seu perfil. Crie a conta de novo na aba Criar conta."); }
    // se já existe uma chave neste aparelho para esta conta, reaproveita (nunca sobrescreve)
    const publicKey = myKeys ? await crypto.subtle.exportKey("jwk", myKeys.publicKey) : await createKeys(uid);
    myKeys = await getLocalKeys(uid);
    let pass, hint = "Ela recupera suas mensagens se você trocar de aparelho. Use algo diferente da senha de login (dica: cinco palavras sorteadas, como rio-lua-pedra-nuvem-cafe) e guarde bem: não dá para redefinir.";
    for (;;) {
      pass = await ask("Crie sua frase-senha", hint);
      if (pass === null) { await sb.auth.signOut({ scope: "local" }); return location.reload(); }
      const fraca = fraseFraca(pass); if (!fraca) break;
      hint = fraca;
    }
    const { error } = await sb.from("profiles").insert({ id: uid, username, public_key: publicKey });
    if (error) {
      await sb.auth.signOut({ scope: "local" }); mostrarLogin();
      return note(error.code === "23505" ? "Esse nome de usuário já existe. Crie a conta de novo com outro nome." : "Não foi possível criar seu perfil: " + error.message);
    }
    localStorage.removeItem("pending-username");
    prof = { id: uid, username, public_key: publicKey };
    if (await saveBackup(uid, pass)) note("Não consegui salvar o backup da sua chave agora. Vou pedir de novo na próxima vez que você entrar.");
  } else if (!myKeys) {
    const { data: bk } = await sb.from("key_backups").select("backup").maybeSingle();
    if (!bk) { await sb.auth.signOut({ scope: "local" }); mostrarLogin(); return note("Este aparelho não tem sua chave e não existe backup, então as mensagens antigas não podem ser lidas."); }
    let hint = "Para ler suas mensagens neste aparelho, digite a frase-senha que você criou no cadastro.";
    for (;;) {
      const pass = await ask("Aparelho novo", hint);
      if (pass === null) { await sb.auth.signOut({ scope: "local" }); return location.reload(); }
      try { await restoreBackup(uid, pass, bk.backup, prof.public_key); break; }
      catch { hint = "Frase-senha incorreta. Tente de novo."; }
    }
    myKeys = await getLocalKeys(uid);
  }

  // a chave pública do servidor precisa ser a MESMA deste aparelho; senão um servidor malicioso poderia forjar o código de segurança
  const minhaPub = await crypto.subtle.exportKey("jwk", myKeys.publicKey);
  if (!mesmaChavePublica(minhaPub, prof.public_key)) {
    const r = await choose("Chave não confere", "A chave guardada neste aparelho é diferente da chave publicada na sua conta. Por segurança, não vou abrir as conversas. Você pode sair, ou restaurar a chave certa com a frase-senha (isso apaga a chave local divergente).", [
      { label: "Restaurar com a frase-senha", value: "restore", cls: "primary" },
      { label: "Sair", value: "", cls: "ghost" }]);
    if (r === "restore") await deleteLocalKeys(uid);
    await sb.auth.signOut({ scope: "local" }); return location.reload();
  }
  ikJwk = await crypto.subtle.exportKey("jwk", myKeys.privateKey); // usada só em memória, para o acordo de chaves
  me = { ...prof, public_key: minhaPub };
  const { data: hasBk } = await sb.from("key_backups").select("user_id").maybeSingle();
  if (!hasBk) await offerBackup(uid);
  $("me").textContent = "@" + me.username; $("nome-txt").textContent = "@" + me.username; try { localStorage.setItem("lacre:eu:" + uid, "@" + me.username); } catch {}
  carregarLista();
  pintarMeu();
  mostrarChat();
  aparelhoPronto = registrarDispositivo(); // identifica este aparelho no servidor ANTES de publicar a chave de recepção (que leva a marca dele)
  await aparelhoPronto;
  if (dispResumo.souPendente) return iniciarEspera(); // aparelho pendente: não lê, não envia e não aparece para quem envia, até um aparelho permitido liberar
  ensureSpk();
  await loadContacts();
  atualizarAviso2fa();
  pedirProtecaoDados().catch(() => {}); setTimeout(atualizarSaudeMenu, 5000); setTimeout(() => { avisoAparelhoNovo().then((mostrou) => { if (!mostrou) lembrarBackup(); }).catch(() => {}); }, 3500);
  sb.channel("msgs", { config: { private: true } })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `recipient_id=eq.${uid}` }, (p) => naFila(() => onIncoming(p.new)))
    .on("postgres_changes", { event: "UPDATE", schema: "public", table: "messages", filter: `sender_id=eq.${uid}` }, (p) => {
      if (p.new.recipient_id === me.id) return; // cópias para mim mesmo não contam
      if (p.new.grupo_id) return marcarVistaDoGrupo(p.new); // em grupo cada pessoa tem a sua linha: o selo "quem viu" vai enchendo
      marcarVistaDoEnvio(p.new);
    })
    .on("postgres_changes", { event: "UPDATE", schema: "public", table: "messages", filter: `recipient_id=eq.${uid}` }, (p) => lidaEmOutroAparelho(p.new)) // li em outro aparelho meu: aqui some a bolinha de não lida
    .subscribe((st, err) => { if (st === "SUBSCRIBED") sincronizar(); else console.warn("canal de mensagens:", st, err?.message || ""); }); // a cada (re)conexão do canal busca o que chegou antes dela ficar ativa: nada se perde no intervalo
  sincronizar();

  // quem está online: presença em tempo real (some sozinha ao fechar o site)
  const pres = presCanal = sb.channel("online", { config: { private: true, presence: { key: uid } } });
  pres.on("broadcast", { event: "dig" }, ({ payload }) => { digitandoRecebe(payload).catch(() => {}); }); // "fulano está digitando…" (cifrado; só vale se for para mim)
  pres.on("presence", { event: "sync" }, () => {
    online = new Set(Object.keys(pres.presenceState()));
    renderContacts(); updateStatus();
  }).subscribe(async (st) => { if (st === "SUBSCRIBED") await pres.track({ at: Date.now() }); });

  document.addEventListener("visibilitychange", () => { markRead(); if (!document.hidden) { loadContacts().catch(() => {}).then(sincronizar); conferirAparelhos(true); conferirDispositivos(); } });
  addEventListener("focus", () => { markRead(); conferirDispositivos(); });
  addEventListener("online", () => { loadContacts().catch(() => {}).then(sincronizar); filaEnviar(); }); // a internet voltou: busca o que chegou nesse meio-tempo e manda o que estava esperando
  filaCarregar().then(() => filaEnviar()); setInterval(filaEnviar, 15000); // (de tempos em tempos tenta de novo: um sinal que volta sem o navegador avisar)
  $("chat").classList.remove("preparando"); document.body.dataset.pronto = "1";
  if (conviteLink) conviteAbrir().catch(() => {}); cvIniciar();
  if (avisoDoLinkEmail) { note(avisoDoLinkEmail); try { history.replaceState(null, "", location.pathname); } catch {} } // (voltou do link de confirmação do e-mail)
  sincronizarNotificacoes(); conferirAparelhos(true, true); conferirDispositivos(true);
  setInterval(() => { if (!document.hidden) { conferirAparelhos(true); conferirDispositivos(); } }, 60000);
  // Rede de segurança: o tempo real do servidor não garante entregar todo aviso (uma conexão que oscila, um evento perdido). De tempos em tempos
  // (e só com a tela à vista) busca o que chegou desde a última conferência; quase sempre não há nada e é uma consulta pequena.
  let pollMs = 30000; try { const v = localStorage.getItem("lacre:poll"); if (v !== null && Number.isFinite(Number(v))) pollMs = Number(v); } catch {} // (os testes ajustam ou desligam)
  if (pollMs > 0) setInterval(() => { if (!document.hidden && !carregandoConversa) { sincronizar(); conferirVistas().catch(() => {}); if (active?.grupo) atualizarLoja(active).catch(() => {}); } }, pollMs);
}

// ---------- Verificação em dois passos (código de app autenticador, TOTP) ----------
const erro2fa = (e) => /rate limit|too many/i.test(e?.message || "") ? "Muitas tentativas. Espere um pouco e tente de novo."
  : /invalid totp|invalid/i.test(e?.message || "") ? "Código incorreto ou vencido. Confira a hora do celular e digite o próximo código."
  : "Não foi possível verificar agora. Tente de novo.";
// Se o IP mudar entre pedir e conferir o desafio, o Supabase recusa: tentamos de novo uma vez.
async function verificarCodigo(factorId, code) {
  for (let i = 0; i < 2; i++) {
    const ch = await sb.auth.mfa.challenge({ factorId }); if (ch.error) return ch.error;
    const v = await sb.auth.mfa.verify({ factorId, challengeId: ch.data.id, code });
    if (!v.error || !/ip addresses mismatch/i.test(v.error.message)) return v.error;
  }
  return new Error("mismatch");
}
async function precisaDoisPassos() {
  const { data } = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
  return data?.nextLevel === "aal2" && data.currentLevel !== "aal2";
}
async function pedirCodigoLogin() {
  const f = (await sb.auth.mfa.listFactors()).data?.totp?.[0]; if (!f) return false;
  let dica = "Abra o app autenticador e digite o código de 6 dígitos do Lacre.";
  for (;;) {
    const code = await ask("Verificação em dois passos", dica, { codigo: true });
    if (code === null) return false;
    const err = await verificarCodigo(f.id, code.trim()); if (!err) return true;
    dica = erro2fa(err);
  }
}
let pendente2fa = null; // fator cadastrado mas ainda não confirmado
async function ativo2fa() { return (await sb.auth.mfa.listFactors()).data?.totp?.[0] ?? null; }
async function atualizarAviso2fa() { const falta = !(await ativo2fa()); $("mfa-nudge").hidden = !falta; $("sec-aviso").hidden = !falta; agendaSnapshot(); }
async function desenharSeguranca() {
  const ativo = await ativo2fa(), msg = $("mfa-msg"); msg.textContent = ""; msg.className = "";
  $("mfa-enroll").hidden = !pendente2fa; $("mfa-off").hidden = !ativo || !!pendente2fa;
  $("mfa-go").hidden = !!ativo && !pendente2fa;
  $("mfa-go").textContent = pendente2fa ? "Confirmar código" : "Ativar verificação";
  const est = pendente2fa ? "pendente" : ativo ? "on" : "off";
  $("mfa-destaque").dataset.estado = est; $("mfa-chip").textContent = pendente2fa ? "Falta confirmar" : ativo ? "Ativada" : "Desativada";
  sb.auth.getUser().then(({ data }) => { const u = data?.user; $("mfa-email-atual").textContent = u?.email ? (u.new_email ? `${u.email} · troca para ${u.new_email} esperando confirmação` : u.email) : "E-mail com que você entra"; }).catch(() => {});
  $("mfa-status").textContent = pendente2fa ? "Falta só confirmar: digite o código que o app mostra."
    : ativo ? "Ativada. Além da senha, o Lacre pede um código do seu app autenticador a cada novo login. Sem o código, ninguém abre a conta, mesmo sabendo a senha."
    : "Com ela, uma senha descoberta não basta para entrar na sua conta.";
}
async function limpar2faPendente() {
  if (!pendente2fa) return; const id = pendente2fa; pendente2fa = null;
  await sb.auth.mfa.unenroll({ factorId: id }).catch(() => {});
}
async function abrirSeguranca() { await limpar2faPendente(); await desenharSeguranca(); $("mfa").showModal(); }
async function trocarFrase() {
  const msg = $("mfa-msg"); msg.className = ""; msg.textContent = "";
  let hint = `Digite a NOVA frase-senha (${MIN_FRASE}+ caracteres; dica: cinco palavras sorteadas, como rio-lua-pedra-nuvem-cafe). Ela substitui a antiga.`, nova;
  for (;;) {
    nova = await ask("Trocar a frase-senha", hint); if (nova === null) return;
    const fraca = fraseFraca(nova); if (!fraca) break; hint = fraca;
  }
  const conf = await ask("Confirme a nova frase-senha", "Digite de novo, igualzinha. Se errar, você pode perder o acesso às mensagens num aparelho novo.");
  if (conf === null) return;
  if (conf !== nova) { msg.textContent = "As duas frases não são iguais. Nada foi alterado."; return; }
  if (await saveBackup(me.id, nova)) { msg.textContent = "Não foi possível salvar agora. A frase antiga continua valendo."; return; }
  msg.className = "ok"; msg.textContent = "Frase-senha trocada. A antiga deixou de funcionar.";
}
$("mfa-pass").onclick = trocarFrase;

// Senha de LOGIN (a da conta). Não confundir com a frase-senha do backup da chave.
const MIN_SENHA = 12; // o servidor aceita até 6; quem impõe 12 é o app, igual ao cadastro
async function trocarSenha() {
  const msg = $("mfa-msg"); msg.className = ""; msg.textContent = "";
  const atual = await ask("Trocar a senha", "Digite a senha ATUAL da sua conta."); if (atual === null) return;
  // confere a senha atual num cliente descartável, sem mexer na sessão que está aberta
  const { data: u } = await sb.auth.getUser(); const email = u?.user?.email;
  const tmp = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const chk = await tmp.auth.signInWithPassword({ email: email || "", password: atual });
  await tmp.auth.signOut({ scope: "local" }).catch(() => {});
  if (chk.error) { msg.textContent = limitado(chk.error) || /rate limit|too many/i.test(chk.error.message) ? "Muitas tentativas seguidas. Espere alguns minutos e tente de novo." : "A senha atual está errada. Nada foi alterado."; return; }
  let hint = `Digite a NOVA senha (${MIN_SENHA}+ caracteres).`, nova;
  for (;;) {
    nova = await ask("Nova senha", hint); if (nova === null) return;
    if (nova.length < MIN_SENHA) hint = `Use pelo menos ${MIN_SENHA} caracteres.`;
    else if (nova === atual) hint = "A nova senha precisa ser diferente da atual.";
    else if (new Set(nova).size < 6) hint = "Evite repetir os mesmos caracteres.";
    else break;
  }
  const conf = await ask("Confirme a nova senha", "Digite de novo, igualzinha.");
  if (conf === null) return;
  if (conf !== nova) { msg.textContent = "As duas senhas não são iguais. Nada foi alterado."; return; }
  const { error } = await sb.auth.updateUser({ password: nova });
  if (error) {
    msg.textContent = error.code === "insufficient_aal" || /aal2|reauth/i.test(error.message) ? "Para trocar a senha, saia e entre de novo digitando o código do app autenticador."
      : error.code === "same_password" ? "A nova senha precisa ser diferente da atual."
      : error.code === "weak_password" ? "Essa senha foi recusada por ser fraca. Escolha outra."
      : limitado(error) || /rate limit|too many/i.test(error.message) ? "Muitas tentativas seguidas. Espere alguns minutos e tente de novo."
      : "Não foi possível trocar agora. A senha antiga continua valendo.";
    return;
  }
  await sb.auth.signOut({ scope: "others" }).catch(() => {}); // derruba os outros aparelhos: quem tinha a senha antiga sai
  msg.className = "ok"; msg.textContent = "Senha trocada. A antiga deixou de funcionar e os outros aparelhos foram desconectados.";
}
$("mfa-senha").onclick = trocarSenha;
// E-mail da conta: pede a senha atual (conferida num cliente descartável, como na troca de senha), o novo e-mail duas vezes, e o servidor manda um link de confirmação.
async function trocarEmail() {
  const msg = $("mfa-msg"); msg.className = ""; msg.textContent = "";
  const atual = await ask("Trocar o e-mail", "Digite a senha da sua conta para continuar."); if (atual === null) return;
  const { data: u } = await sb.auth.getUser(), antigo = u?.user?.email;
  const tmp = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const chk = await tmp.auth.signInWithPassword({ email: antigo || "", password: atual });
  await tmp.auth.signOut({ scope: "local" }).catch(() => {});
  if (chk.error) { msg.textContent = limitado(chk.error) || /rate limit|too many/i.test(chk.error.message) ? "Muitas tentativas seguidas. Espere alguns minutos e tente de novo." : "A senha está errada. Nada foi alterado."; return; }
  let hint = "Digite o NOVO e-mail da conta. Você vai precisar abrir o link que o Lacre mandar para ele.", novo;
  for (;;) {
    novo = await ask("Novo e-mail", hint, { texto: true, max: EMAIL.MAX_EMAIL }); if (novo === null) return;
    if (!EMAIL.emailValido(novo)) hint = "Esse e-mail não parece válido (algo@exemplo.com). Confira e tente de novo.";
    else if (EMAIL.limpaEmail(novo) === EMAIL.limpaEmail(antigo)) hint = "Esse já é o e-mail da conta. Digite outro.";
    else break;
  }
  novo = EMAIL.limpaEmail(novo);
  const conf = await ask("Confirme o novo e-mail", "Digite de novo, igualzinho.", { texto: true, max: EMAIL.MAX_EMAIL }); if (conf === null) return;
  if (EMAIL.limpaEmail(conf) !== novo) { msg.textContent = "Os dois e-mails não são iguais. Nada foi alterado."; return; }
  const { data, error } = await sb.auth.updateUser({ email: novo }, { emailRedirectTo: location.origin + location.pathname });
  if (error) { msg.textContent = EMAIL.erroTroca(error); return; }
  const res = EMAIL.resultadoTroca(data?.user, novo); msg.className = res === "desconhecido" ? "" : "ok"; msg.textContent = EMAIL.textoTroca(res, novo);
  desenharSeguranca().then(() => { msg.className = res === "desconhecido" ? "" : "ok"; msg.textContent = EMAIL.textoTroca(res, novo); }).catch(() => {});
}
$("mfa-email").onclick = trocarEmail;
// ---------- Histórico para outro aparelho ----------
const msgMfa = (t, ok) => { const m = $("mfa-msg"); m.textContent = t; m.className = ok ? "ok" : ""; };
async function exportarMeuHistorico() {
  msgMfa("");
  const modo = await choose("Exportar o histórico", "Cria um arquivo com as suas mensagens já lidas e as suas figurinhas, trancado por uma senha só dele. Ele NÃO vai para o servidor. Use no aparelho novo (Importar histórico) e depois apague o arquivo.", [
    { value: "gerar", label: "Gerar uma senha forte (recomendado)", cls: "primary" }, { value: "minha", label: "Escolher minha própria senha", cls: "ghost" }, { value: "cancel", label: "Cancelar", cls: "ghost" }]);
  if (!modo || modo === "cancel") return;
  let senha;
  if (modo === "gerar") {
    senha = gerarSenha();
    const r = await choose("Anote esta senha", `${senha}\n\nSem ela o arquivo não abre, e ninguém consegue recuperá-la. Anote em papel ou no seu gerenciador de senhas.`, [{ value: "ok", label: "Anotei, continuar", cls: "primary" }, { value: "cancel", label: "Cancelar", cls: "ghost" }]);
    if (r !== "ok") return;
  } else {
    let dica = `Crie a senha do arquivo (${MIN_SENHA_ARQUIVO}+ caracteres). Ela é a única proteção do arquivo: use algo bem diferente das suas outras senhas.`;
    for (;;) {
      senha = await ask("Senha do arquivo", dica); if (senha === null) return;
      const fraca = senha.length < MIN_SENHA_ARQUIVO ? `Use pelo menos ${MIN_SENHA_ARQUIVO} caracteres.` : fraseFraca(senha);
      if (fraca) { dica = fraca; continue; }
      const c = await ask("Confirme a senha", "Digite a mesma senha de novo."); if (c === null) return;
      if (c === senha) break; dica = "As senhas não são iguais. Crie de novo.";
    }
  }
  msgMfa("Preparando o arquivo…", true);
  try {
    const mensagens = await exportarHistorico(me.id); let figs = await exportarFigurinhas(me.id), bytesFigs = figs.reduce((n, x) => n + x.f.b.length, 0);
    while (figs.length && bytesFigs > 30 * 1048576) { const x = figs.pop(); bytesFigs -= x.f.b.length; } // (arquivo grande demais: as menos usadas ficam de fora)
    const itens = [...mensagens, ...figs], texto = await empacotar(me.id, itens, senha);
    const url = URL.createObjectURL(new Blob([texto], { type: "application/octet-stream" }));
    const a = el("a"); a.href = url; a.download = `lacre-historico-${new Date().toISOString().slice(0, 10)}.lacre`; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    try { localStorage.setItem(chaveBackup(), String(Date.now())); } catch {}
    msgMfa(`Arquivo gerado com ${mensagens.length} mensagens${figs.length ? ` e ${figs.length} ${figs.length === 1 ? "figurinha" : "figurinhas"}` : ""}. Guarde-o só onde você controla e apague depois de importar.`, true);
  } catch { msgMfa("Não foi possível gerar o arquivo."); }
}
async function importarFigurinhasDoBackup(figs) { // confere cada figurinha do arquivo (é imagem de verdade e o código bate com o conteúdo) antes de guardar
  const validas = []; let invalidas = 0;
  for (const f of figs) {
    try {
      const bytes = unb(f.b), d = detectarFigurinha(bytes); if (!d) { invalidas++; continue; }
      const id = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 32);
      if (id !== f.id) { invalidas++; continue; } // (o código da figurinha é o hash do próprio conteúdo: se não bate, o arquivo foi alterado)
      validas.push({ id: f.id, mime: d.mime || f.mime, w: d.w || f.w, h: d.h || f.h, anim: !!d.animado, t: Number(f.t) || Date.now(), u: Number(f.u) || 0, bytes });
    } catch { invalidas++; }
  }
  const r = validas.length ? await importarFigurinhas(me.id, validas) : { novas: 0, repetidas: 0, cheia: 0 }; if (figs.length) figs_cache_reset(); return { ...r, invalidas };
}
const figs_cache_reset = () => { figs = null; };
async function importarMeuHistorico(arquivo) {
  msgMfa("");
  if (!arquivo) return;
  if (arquivo.size > 50 * 1048576) return msgMfa("Esse arquivo é grande demais para ser um histórico do Lacre.");
  const texto = await arquivo.text();
  const senha = await ask("Importar o histórico", "Digite a senha desse arquivo."); if (senha === null) return;
  msgMfa("Abrindo o arquivo…", true);
  try {
    const itens = await abrirHistorico(me.id, texto, senha);
    const { mensagens, figurinhas: figs } = separarBackup(itens), r = await importarHistorico(me.id, mensagens), f = await importarFigurinhasDoBackup(figs);
    msgMfa(`Pronto: ${r.novos} mensagens importadas${r.jaExistiam ? ` (${r.jaExistiam} já estavam aqui)` : ""}${figs.length ? `; figurinhas: ${f.novas} ${f.novas === 1 ? "voltou" : "voltaram"}${f.repetidas ? `, ${f.repetidas} já estavam aqui` : ""}${f.cheia ? `, ${f.cheia} ficaram de fora (a lista aceita 80)` : ""}${f.invalidas ? `, ${f.invalidas} não passaram na conferência` : ""}` : ""}. Você pode apagar o arquivo.`, true);
    if (active) open(active);
  } catch (e) { if (e?.message !== "senha" && e?.message !== "formato") console.warn("importar histórico:", e?.name, e?.message); msgMfa(e?.message === "formato" ? "Esse arquivo não é um histórico do Lacre." : "Senha errada, arquivo de outra conta ou arquivo alterado. Nada foi importado."); }
}
$("mfa-exp").onclick = exportarMeuHistorico;
$("mfa-imp").onclick = () => $("mfa-file").click();
$("mfa-file").onchange = () => { const f = $("mfa-file").files[0]; $("mfa-file").value = ""; importarMeuHistorico(f); };
$("sec-btn").onclick = abrirSeguranca; $("mfa-nudge").onclick = abrirSeguranca;
$("mfa").addEventListener("close", async () => { await limpar2faPendente(); });
$("mfa-code").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("mfa-go").click(); } });
$("mfa-go").onclick = async () => {
  const msg = $("mfa-msg"); msg.className = ""; msg.textContent = "";
  if (!pendente2fa) {
    const { data: lista } = await sb.auth.mfa.listFactors(); // restos de tentativas anteriores
    for (const f of lista?.all ?? []) if (f.status === "unverified") await sb.auth.mfa.unenroll({ factorId: f.id }).catch(() => {});
    const en = await sb.auth.mfa.enroll({ factorType: "totp", friendlyName: "Lacre " + new Date().toISOString().slice(0, 16) });
    if (en.error) { msg.textContent = "Não foi possível iniciar agora. Tente de novo."; return; }
    pendente2fa = en.data.id; $("mfa-qr").src = en.data.totp.qr_code; $("mfa-secret").textContent = en.data.totp.secret;
    await desenharSeguranca(); $("mfa-code").value = ""; $("mfa-code").focus(); return;
  }
  const err = await verificarCodigo(pendente2fa, $("mfa-code").value.trim());
  if (err) { msg.textContent = erro2fa(err); $("mfa-code").select(); return; }
  pendente2fa = null; await desenharSeguranca(); atualizarAviso2fa();
  $("mfa-msg").className = "ok"; $("mfa-msg").textContent = "Pronto! A verificação em dois passos está ativada.";
};
$("mfa-off").onclick = async () => {
  const r = await choose("Desativar a verificação em dois passos?", "Sua conta voltará a abrir só com e-mail e senha.", [
    { label: "Desativar", value: "sim", cls: "primary" }, { label: "Manter ativada", value: "", cls: "ghost" }]);
  if (r !== "sim") return;
  const f = await ativo2fa(); if (!f) return;
  const { error } = await sb.auth.mfa.unenroll({ factorId: f.id });
  if (error) { $("mfa-msg").textContent = "Não foi possível desativar agora. Tente de novo."; return; }
  await desenharSeguranca(); atualizarAviso2fa();
};

async function saveBackup(uid, pass) {
  const backup = await makeBackup(uid, pass);
  const { error } = await sb.from("key_backups").upsert({ user_id: uid, backup, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
  return error;
}
async function offerBackup(uid) {
  let hint = "Você ainda não tem backup da sua chave. Crie uma frase-senha para recuperar as mensagens se trocar de aparelho.";
  for (;;) {
    const pass = await ask("Proteja suas mensagens", hint);
    if (pass === null) return;
    const fraca = fraseFraca(pass); if (fraca) { hint = fraca; continue; }
    if (!(await saveBackup(uid, pass))) return;
    hint = "Não foi possível salvar. Tente de novo.";
  }
}

// ---------- Menu da conta (toque na sua foto, no topo) ----------
function abrirMenu() {
  atualizarSaudeMenu();
  blobsUsados(me.id).then((u) => { $("arm-resumo").textContent = `${fmtBytes(u.bytes)} neste aparelho`; }).catch(() => {}); $("menu-fundo").hidden = false; $("menu-conta").hidden = false; $("eu-foto").setAttribute("aria-expanded", "true"); $("menu-conta").querySelector("button")?.focus({ preventScroll: true }); }
function fecharMenu(devolveFoco = true) {
  if ($("menu-conta").hidden) return;
  $("menu-conta").hidden = true; $("menu-fundo").hidden = true; $("eu-foto").setAttribute("aria-expanded", "false"); if (devolveFoco) $("eu-foto").focus({ preventScroll: true });
}
$("eu-foto").onclick = () => ($("menu-conta").hidden ? abrirMenu() : fecharMenu());
$("menu-fundo").onclick = () => fecharMenu();
$("menu-conta").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !b.matches("#notif-btn, #copiar-nome, #tema-btn")) fecharMenu(false); }); // copiar e notificações mostram o resultado ali mesmo
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("menu-conta").hidden && !document.querySelector("dialog[open]")) fecharMenu(); });

// ---------- Aparelhos conectados: onde e quando a conta entrou ----------
let ultimoRegistro = 0;
// Código deste navegador: aleatório, criado na 1ª vez e guardado só aqui (apagar os dados do site cria um novo). O servidor recebe apenas uma versão embaralhada dele.
function codigoAparelho() {
  try { let c = localStorage.getItem("lacre:disp"); if (!/^[0-9a-f]{32}$/.test(c || "")) { c = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join(""); localStorage.setItem("lacre:disp", c); } return c; } catch { return null; }
}
async function registrarAparelho(forca = false) { // avisa o servidor que ESTA sessão está em uso (ele guarda navegador, sistema e local aproximado; o IP não é guardado)
  if (!forca && Date.now() - ultimoRegistro < 300000) return; ultimoRegistro = Date.now();
  try { const t = (await sb.auth.getSession()).data.session?.access_token; if (t) await fetch(FN_APARELHO, { method: "POST", headers: { authorization: "Bearer " + t, apikey: SUPABASE_KEY, "content-type": "application/json" }, body: JSON.stringify({ disp: codigoAparelho() }) }); } catch {}
}
const ICONES_APARELHO = { celular: ["M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z", "M11 18h2"], tablet: ["M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z", "M11 18h2"], computador: ["M4 5h16v11H4z", "M2 19h20"], outro: ["M4 5h16v11H4z", "M2 19h20"] };
function svgAparelho(tipo) { const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) svg.setAttribute(k, v);
  for (const d of ICONES_APARELHO[tipo] || ICONES_APARELHO.outro) { const p = document.createElementNS(ns, "path"); p.setAttribute("d", d); svg.append(p); } return svg; }
const quando = (iso) => new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).replace(",", " às");
const nomePaisPt = (c) => { try { return new Intl.DisplayNames(["pt-BR"], { type: "region" }).of(c); } catch { return c; } };
const riscoDeLocal = (a, lista) => riscoDe(a, lista, nomePaisPt);
function localDe(a) {
  let pais = ""; try { pais = a.pais_codigo ? new Intl.DisplayNames(["pt-BR"], { type: "region" }).of(a.pais_codigo) : ""; } catch { pais = a.pais_codigo || ""; }
  const partes = [a.cidade, a.regiao, pais].filter(Boolean); return partes.length ? partes.join(", ") + " (aproximado)" : "Local indisponível";
}
async function desenharAparelhos() {
  abrirDispositivos();
  const lista = $("aparelhos-lista"); lista.replaceChildren(el("p", "pg-dica sem-recuo", "Carregando…"));
  await registrarAparelho(true); // garante que ESTE aparelho já aparece na lista
  const { data, error } = await sb.rpc("meus_aparelhos");
  if (error) return lista.replaceChildren(el("p", "pg-dica sem-recuo", "Não foi possível ver agora. Tente de novo mais tarde."));
  if (!data?.length) return lista.replaceChildren(el("p", "pg-dica sem-recuo", "Ainda não há acessos registrados."));
  lista.replaceChildren(...data.map((a) => {
    const row = el("div", "linha info" + (a.atual ? " atual" : "")), ic = el("span", "ic"), tx = el("span", "tx"), tit = el("b", null, `${a.navegador} no ${a.sistema}`);
    ic.append(svgAparelho(a.tipo)); row.dataset.sessao = a.session_id;
    const selo = el("span", "selo-estado " + (a.atual ? "" : a.conectado ? "ativo" : "saiu"), a.atual ? "Este aparelho" : a.conectado ? "Sessão ativa" : "Saiu");
    const linhaTit = el("span", "ap-tit"); linhaTit.append(tit, selo);
    if (!a.atual && a.decisao === null) linhaTit.append(el("span", "selo-novo", "Novo"));
    if (a.decisao === "recusado") linhaTit.append(el("span", "selo-novo recusado", "Não reconhecido"));
    tx.append(linhaTit, el("small", null, localDe(a)), el("small", null, `Entrou em ${quando(a.entrou_em)}`), el("small", null, `Último acesso em ${quando(a.ultimo_acesso)}`));
    const risco = !a.atual && a.decisao === null ? riscoDeLocal(a, data) : null; if (risco) tx.append(el("small", "risco " + risco.nivel, "Atenção: " + risco.texto));
    if (!a.atual && a.decisao === null) { // ainda não conferido: dá para decidir aqui também
      const ac = el("span", "ap-acoes"), sim = el("button", "ghost", "Reconheço"), nao = el("button", "ghost perigo", "Não reconheço"); sim.type = nao.type = "button";
      sim.onclick = async () => { await decidirAparelho(a.session_id, "reconhecido"); desenharAparelhos(); };
      nao.onclick = async () => { await decidirAparelho(a.session_id, "recusado"); desenharAparelhos(); };
      ac.append(sim, nao); tx.append(ac);
    }
    row.append(ic, tx); return row;
  }));
}
// ---------- Aviso de aparelho novo: folha ao abrir o Lacre + ponto rosa na foto enquanto houver algo para conferir ----------
const dispensados = new Set(); let conferindoAparelhos = false, conferirDepois = null;
const pendentesAparelhos = (l) => l.filter((a) => !a.atual && (a.decisao === null || (a.decisao === "recusado" && a.conectado))); // novo, ou "não fui eu" que ainda está conectado
async function decidirAparelho(sessao, decisao) { try { await sb.rpc("decidir_aparelho", { p_sessao: sessao, p_decisao: decisao }); } catch {} conferirAparelhos(false); }
async function conferirAparelhos(mostrar = true, forcaRegistro = false) {
  if (!me) return;
  if (conferindoAparelhos) { conferirDepois = { mostrar: mostrar || !!conferirDepois?.mostrar, forcaRegistro: forcaRegistro || !!conferirDepois?.forcaRegistro }; return; } // já conferindo: repete logo depois (para o ponto nunca ficar velho)
  conferindoAparelhos = true;
  try {
    await registrarAparelho(forcaRegistro);
    const { data } = await sb.rpc("meus_aparelhos"); if (!data) return;
    const pend = pendentesAparelhos(data), novos = pend.filter((a) => a.decisao === null);
    $("ap-ponto").hidden = !pend.length; $("sec-aviso-ap").hidden = !pend.length; agendaSnapshot();
    const t = $("mfa-ap-txt"); t.textContent = pend.length ? `● ${pend.length === 1 ? "1 aparelho para conferir" : pend.length + " aparelhos para conferir"}` : "Veja onde e quando sua conta entrou"; t.classList.toggle("aviso", pend.length > 0);
    const alvo = novos.find((a) => !dispensados.has(a.session_id));
    if (mostrar && alvo && !document.querySelector("dialog[open]")) mostrarAparelhoNovo(alvo, novos, data);
  } catch (e) { console.warn("conferir aparelhos:", e?.message || e); } finally { conferindoAparelhos = false; if (conferirDepois) { const p = conferirDepois; conferirDepois = null; conferirAparelhos(p.mostrar, p.forcaRegistro); } }
}
function mostrarAparelhoNovo(a, novos, lista = []) {
  const d = $("novo-aparelho"); d.dataset.sessao = a.session_id;
  $("na-aparelho").textContent = `${a.navegador} no ${a.sistema}`;
  const local = localDe(a); $("na-local").textContent = local.replace(" (aproximado)", ""); $("na-local-nota").textContent = local.includes("aproximado") ? "aproximado, pelo endereço de internet" : "";
  $("na-quando").textContent = quando(a.entrou_em);
  const risco = riscoDeLocal(a, lista); $("na-risco").hidden = !risco; $("na-risco").className = "risco-caixa " + (risco?.nivel || ""); $("na-risco").textContent = risco ? "Atenção: " + risco.texto : "";
  const mais = novos.length - 1; $("na-mais").hidden = mais < 1; $("na-mais").textContent = mais === 1 ? "Há mais 1 aparelho novo para conferir (em Aparelhos conectados)." : `Há mais ${mais} aparelhos novos para conferir (em Aparelhos conectados).`;
  d.showModal(); $("novo-nao").focus({ preventScroll: true });
}
{ const d = $("novo-aparelho");
  d.onclose = () => { if (d.dataset.sessao) dispensados.add(d.dataset.sessao); }; // fechou sem decidir: some por agora, e o ponto rosa continua lembrando
  d.addEventListener("click", (e) => { const r = d.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) d.close(); });
  $("novo-sim").onclick = async () => { const id = d.dataset.sessao; d.close(); await decidirAparelho(id, "reconhecido"); conferirAparelhos(true); };
  $("novo-nao").onclick = async () => { const id = d.dataset.sessao; d.close(); await decidirAparelho(id, "recusado"); await abrirSeguranca(); $("mfa-senha").click(); }; } // (abre a Segurança ANTES: senão a janela da senha ficaria escondida embaixo dela)
$("mfa-aparelhos").onclick = () => { $("aparelhos").showModal(); desenharAparelhos(); };
$("aparelhos-senha").onclick = () => { $("aparelhos").close(); $("mfa-senha").click(); };

// ---------- Aparelhos da conta (que recebem mensagens): este aparelho se identifica, o 1º entra permitido e os outros esperam um aparelho permitido liberar ----------
// Nesta etapa é só o estado e o aviso: o envio e o recebimento de mensagens não dependem disso.
let aparelhoPronto = Promise.resolve(), meuAparelhoId = null, dispResumo = resumoDisp([]), conferindoDisp = false, ultimaConfDisp = 0;
const cacheAparelhos = new Map(); // id da pessoa -> { t, lista }: aparelhos aprovados (com chave de recepção) de cada pessoa, guardados por pouco tempo
async function idDoAparelho() { // código aleatório deste navegador para esta conta; fica cifrado no aparelho e só some em "Sair e apagar chaves" (o servidor o guarda, mas nunca o devolve)
  return withLock(`lacre:aparelho:${me.id}`, async () => {
    const g = await metaGet(me.id, "aparelho"); if (g && idValido(g.id)) return g.id;
    const id = novoId(); await metaPut(me.id, "aparelho", { id }); return id;
  });
}
async function registrarDispositivo() {
  try {
    const id = await idDoAparelho(), { error } = await sb.rpc("registrar_dispositivo", { p_id: id });
    if (error) throw error; meuAparelhoId = id; await carregarDispositivos(); return true;
  } catch (e) { console.warn("registrar aparelho:", e?.message || e); return false; }
}
async function carregarDispositivos() {
  const { data, error } = await sb.rpc("dispositivos_conta"); if (error) throw error;
  dispResumo = resumoDisp(data); return dispResumo;
}
const meuRef = () => (dispResumo.souAprovado && ehRef(dispResumo.eu?.ref) ? dispResumo.eu.ref : null); // o código público deste aparelho, se ele já é permitido
const maisDeUmAparelho = () => dispResumo.lista.filter((a) => a.estado === "aprovado").length > 1;
const quandoCurto = (iso) => { const d = new Date(iso); return Number.isFinite(+d) ? d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : ""; };
function pintarAvisoDispositivos() {
  const b = $("aviso-disp"), r = dispResumo;
  const rec = r.souAprovado ? r.recuperacoes[0] : null;
  const txt = r.souPendente ? "Aguardando permissão de outro aparelho da sua conta."
    : rec ? `Pedido de recuperação da conta: um aparelho novo vai assumir a conta e remover os outros em ${quandoCurto(rec.vale_em)}, se ninguém recusar. Toque para ver.`
    : r.souAprovado && r.pendentes.length ? textoPendentes(r.pendentes.length) + " Toque para ver." : "";
  b.hidden = !txt; b.textContent = txt; b.dataset.estado = r.souPendente ? "pendente" : rec ? "recuperacao" : "pedido";
}
// Recusar ou remover um aparelho encerra a sessão dele no servidor: ele percebe aqui e volta para o login (erro de rede NÃO conta: só sessão recusada ou ausente)
async function sessaoEncerrada() { try { const { error } = await sb.auth.getUser(); return !!error && ([401, 403].includes(error.status) || error.name === "AuthSessionMissingError"); } catch { return false; } } // (sessão apagada no servidor: o Supabase devolve "sessão ausente"; falha de rede é outro erro e não conta)
async function sairDeVez() { await sb.auth.signOut({ scope: "local" }).catch(() => {}); location.reload(); }
async function conferirDispositivos(forca = false) {
  if (!me || conferindoDisp || (!forca && Date.now() - ultimaConfDisp < 3000)) return;
  conferindoDisp = true; ultimaConfDisp = Date.now();
  try {
    await aparelhoPronto;
    let r = await carregarDispositivos();
    if (!r.eu) { // sessão nova (ou aparelho recusado/removido, que perdeu a sessão): registra de novo
      if (await registrarDispositivo()) { r = dispResumo; if (r.souPendente) return location.reload(); ensureSpk(); }
      else if (await sessaoEncerrada()) return sairDeVez();
    }
    cacheAparelhos.clear(); // (a lista de aparelhos de cada contato é refeita no próximo envio)
    pintarAvisoDispositivos(); if ($("aparelhos").open) desenharDispositivos();
  } catch (e) { console.warn("conferir aparelhos da conta:", e?.message || e); if (/42501|nao_autorizado|JWT/i.test(`${e?.code} ${e?.message}`) && await sessaoEncerrada()) return sairDeVez(); } finally { conferindoDisp = false; }
}
$("aviso-disp").onclick = () => { $("aparelhos").showModal(); desenharAparelhos(); };
function botaoDisp(txt, cls, fn) { const b = el("button", cls, txt); b.type = "button"; b.onclick = async () => { b.disabled = true; try { await fn(); } finally { b.disabled = false; } }; return b; }
async function decidirDisp(a, permitir) {
  const { data, error } = await sb.rpc("decidir_dispositivo", { p_ref: a.ref, p_permitir: permitir });
  if (error || data !== true) await note(error ? erroDisp(error) : "Não foi possível agora. Atualize a lista e tente de novo.");
  await conferirDispositivos(true);
}
async function removerDisp(a) {
  const eu = a.atual;
  const r = await choose(eu ? "Remover este aparelho?" : `Remover ${nomeDoAparelho(a)}?`,
    eu ? "Este aparelho sai da lista da conta e a sessão dele é encerrada aqui. Para voltar, entre de novo (ele pedirá permissão se a conta já tiver outro aparelho)." : "Ele sai da lista da conta e é desconectado agora. Para voltar, precisa entrar de novo com a senha e esperar uma nova permissão.",
    [{ label: "Remover", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]);
  if (r !== "sim") return;
  const { data, error } = await sb.rpc("remover_dispositivo", { p_ref: a.ref });
  if (error || data !== true) { await note(error ? erroDisp(error) : "Não foi possível agora. Atualize a lista e tente de novo."); return conferirDispositivos(true); }
  if (eu) { await removerRegistroPush(); try { await metaPut(me.id, "aparelho", null); } catch {} await sb.auth.signOut({ scope: "local" }); location.reload(); return; }
  await conferirDispositivos(true);
}
function desenharDispositivos() {
  const lista = $("dispositivos-lista"), r = dispResumo;
  $("disp-aviso").hidden = !r.souPendente; $("disp-aviso").textContent = r.souPendente ? AVISO_PENDENTE : "";
  const ped = $("disp-pedido"); ped.hidden = !(r.souAprovado && r.pendentes.length); ped.textContent = textoPendentes(r.pendentes.length);
  const rc = $("disp-recup"), rec = r.souAprovado ? r.recuperacoes[0] : null; rc.hidden = !rec;
  rc.textContent = rec ? `Pedido de recuperação da conta, feito em ${quandoCurto(rec.recuperacao_em)}. Se ninguém recusar, vale em ${quandoCurto(rec.vale_em)}: esse aparelho assume a conta e TODOS os outros (inclusive este) são removidos. Se não foi você, toque em Recusar.` : "";
  if (!r.lista.length) return lista.replaceChildren(el("p", "pg-dica sem-recuo", "Carregando…"));
  lista.replaceChildren(...r.lista.map((a) => {
    const row = el("div", "linha info" + (a.atual ? " atual" : "")), ic = el("span", "ic"), tx = el("span", "tx"), linhaTit = el("span", "ap-tit");
    ic.append(svgAparelho(a.tipo)); row.dataset.ref = a.ref; row.dataset.estado = a.estado;
    linhaTit.append(el("b", null, nomeDoAparelho(a)));
    if (a.atual) linhaTit.append(el("span", "selo-estado", "Este aparelho"));
    linhaTit.append(a.estado === "pendente" ? el("span", "selo-novo", "Aguardando permissão") : el("span", "selo-estado ativo", "Permitido"));
    tx.append(linhaTit, el("small", null, localDe(a)), el("small", null, `Entrou em ${quando(a.criado_em)}`));
    if (a.estado === "pendente" && a.recuperacao_em) tx.append(el("small", "recup", `Pediu a recuperação da conta; vale em ${quandoCurto(a.vale_em)}`));
    const ac = el("span", "ap-acoes");
    if (a.estado === "pendente" && !a.atual && r.souAprovado) ac.append(botaoDisp("Permitir", "ghost", () => decidirDisp(a, true)), botaoDisp("Recusar", "ghost perigo", async () => { if (await choose(`Recusar ${nomeDoAparelho(a)}?`, "O pedido é recusado e esse aparelho é desconectado. Para tentar de novo, ele precisa entrar com a senha outra vez.", [{ label: "Recusar", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]) === "sim") await decidirDisp(a, false); }));
    else if (a.atual || r.souAprovado) ac.append(botaoDisp(a.atual ? "Remover este aparelho" : "Remover", "ghost perigo", () => removerDisp(a)));
    if (ac.childElementCount) tx.append(ac);
    row.append(ic, tx); return row;
  }));
}
async function abrirDispositivos() { desenharDispositivos(); await conferirDispositivos(true); }

// ---------- Aparelho pendente: tela cheia "Aguardando permissão" (sem conversas, sem chaves de recepção, sem tempo real) ----------
let esperaQuando = 0;
function iniciarEspera() {
  $("chat").hidden = true; $("abrindo").hidden = true; $("espera").hidden = false; document.body.dataset.espera = "1";
  const confere = () => conferirEspera();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) confere(); }); addEventListener("focus", confere);
  setInterval(() => { if (!document.hidden) confere(); }, 8000); setInterval(pintarEspera, 1000);
  esperaQuando = Date.now(); pintarEspera(); registrarAparelho(true); confere(); // (o acesso desta sessão é registrado: é o que dá nome ao aparelho na lista e faz os outros aparelhos receberem o aviso de "aparelho novo")
}
async function conferirEspera() {
  if (conferindoDisp) return; conferindoDisp = true;
  try {
    registrarAparelho();
    let r = await carregarDispositivos();
    if (!r.eu) { if (await registrarDispositivo()) r = dispResumo; else if (await sessaoEncerrada()) return sairDeVez(); }
    if (r.souAprovado) return location.reload(); // foi permitido (ou concluiu a recuperação): entra sozinho
    esperaQuando = Date.now(); pintarEspera();
  } catch (e) { console.warn("espera:", e?.message || e); if (/42501|nao_autorizado|JWT/i.test(`${e?.code} ${e?.message}`) && await sessaoEncerrada()) return sairDeVez(); }
  finally { conferindoDisp = false; }
}
function pintarEspera() {
  const eu = dispResumo.eu; if (!eu || $("espera").hidden) return;
  const pedido = !!(eu.recuperacao_em && eu.vale_em), falta = pedido ? Math.max(0, faltaMs(eu.vale_em, eu.agora) - (Date.now() - esperaQuando)) : null;
  $("espera-caixa-pedido").hidden = !pedido; if (pedido) { $("espera-caixa-pedir").hidden = true; $("espera-perdi").hidden = true; }
  else $("espera-perdi").hidden = !$("espera-caixa-pedir").hidden;
  if (pedido) {
    $("espera-pedido-txt").textContent = falta > 0 ? `Pedido de recuperação feito em ${quandoCurto(eu.recuperacao_em)}. Faltam ${textoFalta(falta)} (vale em ${quandoCurto(eu.vale_em)}). ${AVISO_RECUPERACAO} Qualquer aparelho conectado pode recusar até lá.`
      : `Prazo cumprido. ${AVISO_RECUPERACAO} Toque em Concluir para assumir a conta.`;
    $("espera-concluir").disabled = falta > 0;
  }
}
$("espera-perdi").onclick = () => { $("espera-caixa-pedir").hidden = false; $("espera-perdi").hidden = true; };
$("espera-sair").onclick = () => sairDeVez();
$("espera-pedir").onclick = async () => {
  if (await choose("Pedir a recuperação da conta?", "Daqui a 24 horas, se nenhum aparelho conectado recusar, este aparelho passa a valer e todos os outros aparelhos da conta são removidos e desconectados.", [{ label: "Pedir recuperação", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]) !== "sim") return;
  const { data, error } = await sb.rpc("pedir_recuperacao");
  if (error || !data) await note(error ? erroDisp(error) : "Não foi possível agora. Tente de novo."); await conferirEspera();
};
$("espera-cancelar").onclick = async () => { const { error } = await sb.rpc("cancelar_recuperacao"); if (error) await note(erroDisp(error)); $("espera-caixa-pedir").hidden = true; await conferirEspera(); };
$("espera-concluir").onclick = async () => {
  if (await choose("Concluir a recuperação?", "Todos os outros aparelhos da conta serão removidos e desconectados agora, e este passa a ser o único aparelho permitido.", [{ label: "Concluir", value: "sim", cls: "primary" }, { label: "Agora não", value: "", cls: "ghost" }]) !== "sim") return;
  const { data, error } = await sb.rpc("concluir_recuperacao");
  if (error || data !== true) { await note(error ? erroDisp(error) : "Ainda não deu o prazo, ou o pedido foi recusado. Atualizei a tela."); return conferirEspera(); }
  location.reload();
};

// ---------- Armazenamento: o que este aparelho guarda e o que você já enviou ao servidor ----------
const MB = 1048576, LIMITE_SERVIDOR = 400 * MB; // (o mesmo limite por pessoa que o servidor aplica)
const fmtBytes = (n) => (n >= MB ? (n / MB).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " MB" : n > 0 && n < 1024 ? "< 1 KB" : Math.round(n / 1024) + " KB");
function pintaUso(id, bytes, limite) { const i = $(id); i.style.width = Math.min(100, Math.max(bytes > 0 ? 2 : 0, (bytes / limite) * 100)) + "%"; i.classList.toggle("cheio", bytes / limite >= 0.8); }
async function desenharArmazenamento() {
  try {
    const u = await usoLocal(me.id), c = u.cache;
    $("arm-cache-txt").textContent = `${fmtBytes(c.bytes)} de no máximo ${fmtBytes(BLOB_MAX)} · ${c.arquivos} ${c.arquivos === 1 ? "arquivo" : "arquivos"}`; pintaUso("arm-cache-bar", c.bytes, BLOB_MAX);
    $("arm-hist-txt").textContent = `${u.mensagens} ${u.mensagens === 1 ? "mensagem guardada" : "mensagens guardadas"}, só o texto e os dados, cifrados`; $("arm-hist-tam").textContent = fmtBytes(u.historicoBytes);
    $("arm-stk-txt").textContent = `${u.figurinhas} ${u.figurinhas === 1 ? "figurinha" : "figurinhas"}`; $("arm-stk-tam").textContent = fmtBytes(u.figurinhasBytes);
    $("arm-limpar").disabled = c.arquivos === 0; $("arm-resumo").textContent = `${fmtBytes(c.bytes)} neste aparelho`;
  } catch { $("arm-cache-txt").textContent = "Não foi possível ler agora."; }
  desenharModelosIA().catch(() => {}); desenharProtecao().catch(() => {});
  $("arm-srv-txt").textContent = "Calculando…"; pintaUso("arm-srv-bar", 0, 1);
  const { data, error } = await sb.rpc("meu_uso_arquivos");
  if (error || !data?.[0]) { $("arm-srv-txt").textContent = "Não foi possível ver agora. Tente de novo mais tarde."; return; }
  const n = Number(data[0].arquivos) || 0, bytes = Number(data[0].bytes) || 0;
  $("arm-srv-txt").textContent = `${fmtBytes(bytes)} de ${fmtBytes(LIMITE_SERVIDOR)} · ${n} ${n === 1 ? "arquivo" : "arquivos"}`; pintaUso("arm-srv-bar", bytes, LIMITE_SERVIDOR);
}
$("arm-btn").onclick = async () => { $("arm-msg").textContent = ""; $("arm-srv-txt").textContent = "Calculando…"; $("armaz").showModal(); await desenharArmazenamento(); }; // (limpa antes de abrir: nunca aparece o valor da vez anterior)
// ---------- Proteção dos dados deste aparelho, backup do histórico e aviso de aparelho novo ----------
// O histórico e a chave ficam só neste aparelho. Sem "armazenamento persistente", o navegador (Chrome no Android, por exemplo) pode apagar tudo sozinho quando falta espaço:
// foi o que apagou o histórico de um celular. Por isso o Lacre PEDE proteção ao navegador, mostra se ela está ligada, lembra de fazer backup e avisa quando um aparelho entra sem histórico.
async function estadoDaProtecao() { try { if (!navigator.storage?.persisted) return { suportado: false }; return { suportado: true, persistido: await navigator.storage.persisted() }; } catch { return { suportado: false }; } }
async function pedirProtecaoDados() { try { if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch {} return estadoDaProtecao(); }
const chaveBackup = () => `lacre:backup:${me.id}`, chaveLembrete = () => `lacre:lembrete-backup:${me.id}`;
const lerNum = (k) => { try { const v = Number(localStorage.getItem(k)); return Number.isFinite(v) && v > 0 ? v : null; } catch { return null; } };
async function desenharProtecao() {
  const e = DL.estadoProtecao(await estadoDaProtecao()); $("arm-prot-t").textContent = e.titulo; $("arm-prot-txt").textContent = e.texto; $("arm-prot-pedir").hidden = e.estado !== "nao-garantida"; // (o botão só aparece quando falta proteção)
  $("arm-bk-txt").textContent = DL.textoBackup(lerNum(chaveBackup()));
}
$("arm-prot-pedir").onclick = async () => { const antes = await estadoDaProtecao(); await pedirProtecaoDados(); await desenharProtecao(); const depois = await estadoDaProtecao(); if (antes.persistido === false && depois.persistido === false) $("arm-msg").textContent = DL.dicaProtecaoNegada; else if (depois.persistido) $("arm-msg").textContent = "Pronto: o navegador vai proteger os dados do Lacre."; };
$("arm-bk-fazer").onclick = async () => { $("armaz").close(); await abrirSeguranca(); await exportarMeuHistorico(); };
// ---------- Saúde da conta: o que protege a conta, num lugar só (a conta é feita em saude.js) ----------
let chaveNoServidor = null; // (uma vez que existe o backup da chave, não precisa perguntar de novo)
async function lerSaude() {
  const u = await usoLocal(me.id).catch(() => null);
  if (chaveNoServidor !== true) { try { const { data, error } = await sb.from("key_backups").select("user_id").maybeSingle(); chaveNoServidor = error ? null : !!data; } catch { chaveNoServidor = null; } }
  const itens = SA.itensSaude({ doisPassos: !!(await ativo2fa().catch(() => null)), backupMs: lerNum(chaveBackup()), mensagens: u?.mensagens ?? 0, protecao: DL.estadoProtecao(await estadoDaProtecao()).estado, temBackupChave: chaveNoServidor, aparelhos: { total: dispResumo.lista.length, pendentes: dispResumo.pendentes.length } });
  return { itens, p: SA.pontuacao(itens) };
}
async function atualizarSaudeMenu() { try { const { p } = await lerSaude(), t = SA.avisoMenu(p), a = $("saude-aviso"); a.textContent = t; a.hidden = !t; } catch {} }
const ACOES_SAUDE = {
  backup: async () => { $("saude").close(); await abrirSeguranca(); await exportarMeuHistorico(); },
  protecao: async () => { const antes = await estadoDaProtecao(); await pedirProtecaoDados(); const depois = await estadoDaProtecao(); if (antes.persistido === false && depois.persistido === false) note(DL.dicaProtecaoNegada); await desenharSaude(); },
  "2fa": async () => { $("saude").close(); await abrirSeguranca(); },
  frase: async () => { await offerBackup(me.id); chaveNoServidor = null; await desenharSaude(); },
  aparelhos: async () => { $("saude").close(); $("aparelhos").showModal(); await desenharAparelhos(); },
};
async function desenharSaude() {
  const { itens, p } = await lerSaude(), anel = $("saude-anel"), lista = $("saude-lista"); lista.replaceChildren();
  anel.style.setProperty("--graus", p.graus + "deg"); anel.classList.toggle("ok", p.emOrdem); anel.setAttribute("aria-label", `${p.ok} de ${p.total} em ordem`); $("saude-num").textContent = `${p.ok}/${p.total}`;
  const f = $("saude-frase"); f.replaceChildren(); if (p.emOrdem) f.textContent = p.frase; else { const [ini, ...resto] = p.frase.split(" para "); f.append(el("b", null, ini), " para " + resto.join(" para ")); }
  for (const i of itens) {
    const linha = el("div", `saude-linha ${i.estado}`), tx = el("div", "saude-tx"); tx.append(el("b", null, i.titulo), el("span", null, i.texto));
    linha.append(el("span", "saude-ic", i.estado === "ok" ? "✓" : i.estado === "neutro" ? "?" : "!"), tx);
    if (i.acao) { const b = el("button", "saude-bt" + (i.acao.leve ? " leve" : ""), i.acao.rotulo); b.type = "button"; b.dataset.acao = i.acao.id; b.setAttribute("aria-label", `${i.acao.rotulo}: ${i.titulo}`); b.onclick = () => ACOES_SAUDE[i.acao.id]?.().catch(() => {}); linha.append(b); }
    lista.append(linha);
  }
  atualizarSaudeMenu();
}
$("saude-btn").onclick = async () => { fecharMenu(false); $("saude-num").textContent = "…"; $("saude-frase").textContent = "Conferindo…"; $("saude-lista").replaceChildren(); $("saude").showModal(); await desenharSaude(); };
const nadaAbertoPorCima = () => !document.querySelector("dialog[open]");
async function avisoAparelhoNovo() { // true se mostrou o aviso
  if (!me || !nadaAbertoPorCima() || !dispResumo.souAprovado) return false; const id = meuAparelhoId || dispResumo.eu?.ref || ""; if (!id) return false;
  const chave = `lacre:aviso-aparelho-novo:${me.id}:${id}`; let jaAvisado = false; try { jaAvisado = localStorage.getItem(chave) === "1"; } catch {}
  const u = await usoLocal(me.id).catch(() => null); if (!u || !DL.deveAvisarAparelhoNovo({ mensagensLocais: u.mensagens, lista: dispResumo.lista, jaAvisado })) return false;
  try { localStorage.setItem(chave, "1"); } catch {}
  $("aviso-novo").hidden = false; return true; // uma faixa no alto (não trava a tela como uma janela): tocar nela explica e leva à Segurança
}
$("aviso-novo").onclick = async () => { $("aviso-novo").hidden = true; const r = await choose("Este aparelho não tem o histórico antigo", DL.TEXTO_APARELHO_NOVO, [{ value: "ir", label: "Abrir Segurança", cls: "primary" }, { value: "", label: "Entendi", cls: "ghost" }]); if (r === "ir") await abrirSeguranca(); };
async function lembrarBackup() {
  if (!me || !nadaAbertoPorCima()) return; const u = await usoLocal(me.id).catch(() => null); if (!u || !DL.deveLembrarBackup({ mensagens: u.mensagens, ultimoBackupMs: lerNum(chaveBackup()), ultimoLembreteMs: lerNum(chaveLembrete()) })) return;
  try { localStorage.setItem(chaveLembrete(), String(Date.now())); } catch {}
  const r = await choose("Faça um backup do histórico", `O histórico das suas conversas (${u.mensagens} mensagens) fica só neste aparelho. Se o navegador apagar os dados do Lacre, ele se perde. O backup é um arquivo trancado por uma senha, que não vai para o servidor.`, [{ value: "sim", label: "Fazer o backup agora", cls: "primary" }, { value: "", label: "Depois", cls: "ghost" }]);
  if (r === "sim") { await abrirSeguranca(); await exportarMeuHistorico(); }
}
async function desenharModelosIA() { // quais modelos de IA estão no aparelho (cada um com botão para apagar)
  const rsOk = await modeloResumoBaixado(), tr = []; for (const id of IDS_MODELOS) if (await modeloBaixado(id)) tr.push(`${MODELOS[id].nome} (${mbDoModelo(id)} MB)`);
  $("arm-ia-resumo-txt").textContent = rsOk ? `Instalado: ${RS.mbTotais()} MB` : "Não está instalado"; $("arm-ia-resumo-apagar").hidden = !rsOk;
  $("arm-ia-tr-txt").textContent = tr.length ? `Instalado: ${tr.join(" e ")}` : "Nenhum modelo instalado"; $("arm-ia-tr-apagar").hidden = !tr.length;
}
$("arm-ia-resumo-apagar").onclick = async () => {
  const r = await choose("Apagar o modelo de resumo?", `Tira do aparelho os ${RS.mbTotais()} MB do modelo de IA que resume áudios. Nenhuma mensagem será apagada. Para resumir de novo, ele precisa ser baixado outra vez.`, [{ label: "Apagar o modelo", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]);
  if (r !== "sim") return; await apagarModeloResumo(); rsMataWorker(); rs.textos.clear(); $("arm-msg").textContent = "Modelo de resumo apagado."; await desenharModelosIA();
};
$("arm-ia-tr-apagar").onclick = async () => {
  const r = await choose("Apagar os modelos de transcrição?", "Tira do aparelho os modelos que transformam áudio em texto. Nenhuma mensagem será apagada. Para transcrever de novo, o modelo precisa ser baixado outra vez.", [{ label: "Apagar os modelos", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]);
  if (r !== "sim") return; for (const id of IDS_MODELOS) await apagarModelo(id); trMataWorker(); $("arm-msg").textContent = "Modelos de transcrição apagados."; await desenharModelosIA();
};
$("arm-limpar").onclick = async () => {
  const r = await choose("Liberar espaço?", "Apaga só as fotos, áudios, vídeos e figurinhas baixados neste aparelho. Nenhuma mensagem será apagada. Quando você abrir um arquivo de novo, ele baixa outra vez.", [
    { label: "Liberar espaço", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]);
  if (r !== "sim") return;
  try { const antes = (await blobsUsados(me.id)).bytes; await limparBlobs(me.id); $("arm-msg").textContent = `Pronto: ${fmtBytes(antes)} liberados.`; }
  catch { $("arm-msg").textContent = ""; await note("Não foi possível liberar o espaço agora. Tente de novo."); }
  await desenharArmazenamento();
};

// ---------- Aparência: automática (segue o aparelho), clara ou escura ----------
const TEMAS = ["auto", "claro", "escuro"], NOME_TEMA = { auto: "automática", claro: "clara", escuro: "escura" };
let tema = "auto"; try { const t = localStorage.getItem("lacre:tema"); if (TEMAS.includes(t)) tema = t; } catch {}
function aplicarTema() {
  const r = document.documentElement; if (tema === "auto") delete r.dataset.tema; else r.dataset.tema = tema;
  $("tema-estado").textContent = NOME_TEMA[tema]; $("tema-btn").setAttribute("aria-label", `Aparência: ${NOME_TEMA[tema]}. Tocar para trocar`);
}
$("tema-btn").onclick = () => { tema = TEMAS[(TEMAS.indexOf(tema) + 1) % TEMAS.length]; try { localStorage.setItem("lacre:tema", tema); } catch {} aplicarTema(); };
aplicarTema();

// ---------- Chamar um amigo (botão flutuante) ----------
$("chamar-fab").onclick = () => { $("chamar").showModal(); $("add-user").focus(); };

// ---------- Meu nome (o que os amigos digitam para me chamar) ----------
let nomeTimer = 0;
async function copiarTexto(txt, origem) { // área de transferência; se o navegador não deixar, seleciona o texto para copiar à mão
  try { await navigator.clipboard.writeText(txt); return true; } catch {}
  try { const r = document.createRange(); r.selectNodeContents(origem); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); const ok = document.execCommand("copy"); sel.removeAllRanges(); return ok; } catch { return false; }
}
$("copiar-nome").onclick = async () => {
  const nome = $("nome-txt").textContent; if (!nome) return;
  const ok = await copiarTexto(nome, $("nome-txt"));
  const t = $("nome-aviso"); t.textContent = ok ? "Copiado ✓" : "Não deu para copiar: segure no nome"; t.hidden = false; $("nome-rot").hidden = true;
  clearTimeout(nomeTimer); nomeTimer = setTimeout(() => { t.hidden = true; $("nome-rot").hidden = false; }, 2200);
};
// ----- trocar o nome de usuário (o banco confere tudo: formato, nome já existente ou reservado, e o prazo entre trocas) -----
const erroNome = (e) => { const m = e?.message || "";
  if (/nome_em_uso/.test(m) || e?.code === "23505") return "Esse nome já existe (ou é o nome antigo de alguém e ainda está reservado). Escolha outro.";
  if (/troca_cedo/.test(m)) { const d = dataLiberada(e.details); return d ? `Você já trocou o nome há pouco. Pode trocar de novo a partir de ${d.toLocaleDateString("pt-BR")}.` : "Você já trocou o nome há pouco. Tente de novo mais tarde."; }
  if (/nome_invalido/.test(m)) return "Use de 3 a 20 letras minúsculas sem acento, números ou _."; if (/mesmo_nome/.test(m)) return "Esse já é o seu nome.";
  return limitado(e) ? "Muitas tentativas seguidas. Espere um minuto." : "Não foi possível trocar agora. Tente de novo."; };
async function nomeTrocado(novo) {
  msgPerfil("Avisando seus contatos…", true); me.username = novo; try { localStorage.setItem("lacre:eu:" + me.id, "@" + novo); } catch {}
  await atualizarGrupos(true).catch(() => {});
  const gente = new Map(contacts); for (const g of grupos.values()) for (const p of g.membros.values()) gente.set(p.id, p); // avisa contatos e participantes de grupos: eles atualizam na hora
  // (espera o envio terminar: se a pessoa recarregar a página logo depois da troca, o aviso não pode se perder pelo caminho)
  await enviarVarios([...gente.values()].filter((p) => p.id !== me.id), { type: "hello", gr: 1, pf: 1 }, { avisar: false }).catch((e) => console.warn("aviso de troca de nome:", e?.code, e?.message || e));
  for (const id of ["me", "nome-txt", "perfil-nome"]) $(id).textContent = "@" + novo; pintarMeu(); msgPerfil(`Pronto: você agora é @${novo}.`, true);
}
$("perfil-trocar").onclick = async () => {
  msgPerfil("");
  let dica = `Digite o novo nome (3 a 20 letras minúsculas sem acento, números ou _). Só dá para trocar uma vez a cada ${DIAS_TROCA} dias, e o nome antigo fica reservado por ${DIAS_TROCA} dias.`, novo;
  for (;;) {
    const v = await ask("Trocar nome de usuário", dica, { texto: true, valor: "@" + me.username, max: 21 }); if (v === null) return;
    novo = limpaUsuario(v); if (!novo) { dica = "Use de 3 a 20 letras minúsculas sem acento, números ou _."; continue; }
    if (novo === me.username) { dica = "Esse já é o seu nome. Digite outro."; continue; } break;
  }
  const r = await choose(`Trocar para @${novo}?`, `Seus contatos veem o aviso "@${me.username} agora é @${novo}". O nome @${me.username} fica reservado só para você por ${DIAS_TROCA} dias, e você só poderá trocar de novo depois desse prazo.`, [{ label: "Trocar o nome", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]);
  if (r !== "sim") return;
  const { data, error } = await sb.rpc("trocar_nome", { p_novo: novo }); if (error) return msgPerfil(erroNome(error));
  await nomeTrocado(data || novo);
};
$("perfil-copiar").onclick = async () => msgPerfil(await copiarTexto($("perfil-nome").textContent, $("perfil-nome")) ? "Nome copiado ✓" : "Não deu para copiar: segure no nome", true);

// ---------- Foto de perfil ----------
const fotoCache = new Map(); // caminho -> blob: URL (o nome do arquivo muda a cada foto nova, então nunca fica velho)
async function fotoUrl(path) {
  if (typeof path !== "string" || !CAMINHO_OK.test(path)) return null;
  if (fotoCache.has(path)) return fotoCache.get(path);
  let bytes = await getBlob(me.id, "avatar:" + path).catch(() => null), tipo = path.endsWith(".webp") ? "image/webp" : "image/jpeg";
  if (!bytes) {
    const { data, error } = await sb.storage.from("avatars").download(path);
    if (error) return null;
    bytes = new Uint8Array(await data.arrayBuffer()); if (bytes.byteLength > 150 * 1024) return null;
    putBlob(me.id, "avatar:" + path, bytes).catch(() => {});
  }
  const url = URL.createObjectURL(new Blob([bytes], { type: tipo })); fotoCache.set(path, url); return url;
}
// mostra a foto (ou a inicial do nome enquanto não há foto / carrega)
function pintarAvatar(node, p, abrivel = false) {
  node.classList.remove("grupo");
  node.replaceChildren(); node.textContent = p.username[0]; node.dataset.foto = p.avatar || "";
  if (abrivel) { node.onclick = null; node.classList.remove("abre"); node.removeAttribute("title"); if (node.tagName === "BUTTON") node.disabled = true; }
  if (!p.avatar) return;
  const mini = miniaturas.get(p.avatar); if (mini) { const im0 = el("img"); im0.alt = ""; im0.src = mini; im0.draggable = false; node.replaceChildren(im0); } // (a miniatura da última vez já aparece; a foto inteira troca por ela quando carregar)
  if (abrivel) { // tocar na foto abre ela grande (na lista, sem abrir a conversa junto)
    node.classList.add("abre"); node.title = "Ver a foto de @" + p.username; if (node.tagName === "BUTTON") node.disabled = false;
    node.onclick = (e) => { e.stopPropagation(); e.preventDefault(); abrirFoto(p, node); };
  }
  fotoUrl(p.avatar).then((url) => {
    if (!url || node.dataset.foto !== p.avatar) return;
    const im = el("img"); im.alt = ""; im.src = url; im.draggable = false; node.replaceChildren(im); agendaSnapshot();
  }).catch(() => {});
}
// ---------- Foto ampliada (com animação: a foto "voa" do lugar onde está até o centro, e volta ao fechar) ----------
let origemViewer = null, fechandoViewer = false;
const EASE = "cubic-bezier(.2,.8,.2,1)";
function transformaDe(origem, im) { // do centro da foto grande até o lugar da miniatura
  const a = origem.getBoundingClientRect(), b = im.getBoundingClientRect();
  return `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${a.width / b.width})`;
}
function abrirViewer(url, alt, { perfil = false, origem = null } = {}) {
  const d = $("viewer"), im = $("viewer-img"); fechandoViewer = false; d.classList.remove("saindo");
  im.className = perfil ? "perfil" : ""; im.alt = alt; im.src = url; origemViewer = origem; d.showModal();
  if (reduced) return;
  if (origem?.isConnected) im.animate([{ transform: transformaDe(origem, im), borderRadius: "50%" }, { transform: "none", borderRadius: getComputedStyle(im).borderRadius }], { duration: 340, easing: EASE });
  else im.animate([{ transform: "scale(.9)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 220, easing: EASE });
}
async function fecharViewer() {
  const d = $("viewer"), im = $("viewer-img"); if (!d.open || fechandoViewer) return;
  if (reduced) return d.close();
  fechandoViewer = true; d.classList.add("saindo");
  const o = origemViewer?.isConnected ? origemViewer : null;
  const anim = o ? im.animate([{ transform: "none", borderRadius: getComputedStyle(im).borderRadius }, { transform: transformaDe(o, im), borderRadius: "50%" }], { duration: 260, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" })
    : im.animate([{ transform: "none", opacity: 1 }, { transform: "scale(.92)", opacity: 0 }], { duration: 180, easing: "ease-in", fill: "forwards" });
  await anim.finished.catch(() => {});
  d.close(); d.classList.remove("saindo"); anim.cancel(); fechandoViewer = false;
}
// grupo: quadrado de cantos redondos com a inicial do nome (pessoas são círculos)
const fotoGrupoCache = new Map(); // caminho do arquivo -> blob: URL (o caminho muda a cada foto nova, então nunca fica velho)
async function fotoDoGrupo(g) { // baixa o arquivo cifrado, abre com a chave do grupo e devolve uma URL local
  const f = g.foto; if (!f || !g.gk) return null;
  if (fotoGrupoCache.has(f.p)) return fotoGrupoCache.get(f.p);
  let enc = await getBlob(me.id, f.p).catch(() => null);
  if (!enc) { const { data, error } = await sb.storage.from("media").download(f.p); if (error) return null; enc = new Uint8Array(await data.arrayBuffer()); if (enc.byteLength > 400 * 1024) return null; putBlob(me.id, f.p, enc).catch(() => {}); }
  let bytes; try { bytes = await abrirFotoCifrada(g.gk, g.id, enc, f.iv); } catch { delBlob(me.id, f.p).catch(() => {}); return null; }
  const tipo = bytes[8] === 0x57 ? "image/webp" : "image/jpeg"; // (WebP começa com "RIFF....WEBP")
  const url = URL.createObjectURL(new Blob([bytes], { type: tipo })); fotoGrupoCache.set(f.p, url); return url;
}
function pintarAvatarGrupo(node, g, abreDados = false) {
  node.replaceChildren(); node.dataset.foto = g.foto?.p || ""; node.classList.add("grupo"); node.classList.remove("abre"); node.removeAttribute("title");
  node.textContent = [...(g.nome || "G")][0];
  if (node.tagName === "BUTTON") { node.disabled = !abreDados; node.onclick = abreDados ? () => abrirInfoGrupo(g) : null; }
  const mini = g.foto && miniaturas.get(g.foto.p); if (mini) { const im0 = el("img"); im0.alt = ""; im0.src = mini; im0.draggable = false; node.replaceChildren(im0); }
  if (g.foto) fotoDoGrupo(g).then((url) => { if (!url || node.dataset.foto !== g.foto?.p) return; const im = el("img"); im.alt = ""; im.src = url; im.draggable = false; node.replaceChildren(im); agendaSnapshot(); }).catch(() => {});
}
function svgIcone(caminhos, tam = 22) {
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
  for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: tam, height: tam, fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) svg.setAttribute(k, v);
  for (const d of caminhos) { const pa = document.createElementNS(ns, "path"); pa.setAttribute("d", d); svg.append(pa); }
  return svg;
}
const pintarMeu = () => { pintarAvatar($("eu-foto"), me); pintarAvatar($("menu-av"), me); };
async function abrirFoto(p, origem) {
  const url = await fotoUrl(p.avatar).catch(() => null); if (!url) return;
  abrirViewer(url, "Foto de perfil de @" + p.username, { perfil: true, origem });
}
// ----- nomes de usuário que mudam -----
function guardaNomes() { const o = {}; for (const [id, p] of contacts) o[id] = p.username; gravarLS("nomes", o); }
async function aplicarNome(id, nome, de) { // um contato (ou participante de grupo) trocou o nome de usuário
  const c = contacts.get(id) || perfis.get(id); if (!c || typeof nome !== "string") return;
  const antes = de || c.username; c.username = nome; const o = perfis.get(id); if (o) o.username = nome;
  if (antes === nome) return;
  const k = "d:" + id, est = (await metaGet(me.id, k).catch(() => null)) || { avisos: [] };
  est.avisos = [...(est.avisos || []), { tipo: "renomeou", de: antes, nome, t: Date.now() }].slice(-30); await metaPut(me.id, k, est).catch(() => {}); // (o aviso fica na conversa, no lugar certo, mesmo depois de recarregar)
  renderContacts(); guardaNomes();
  if (active?.id === id && !active.grupo) { $("conv-title").textContent = "@" + nome; $("msgs-empty")?.remove(); addAviso(textoAviso({ tipo: "renomeou", de: antes, nome })); }
}
async function atualizarPerfisContatos() { // alguém avisou que o perfil mudou: busca os nomes e fotos atuais
  const ids = [...contacts.keys()]; if (!ids.length) return;
  const { data } = await sb.from("profiles").select("id,username,avatar").in("id", ids);
  for (const p of data || []) { const c = contacts.get(p.id); if (!c) continue; if (p.username !== c.username) await aplicarNome(p.id, p.username); if ((p.avatar || null) !== (c.avatar || null)) c.avatar = p.avatar; }
  renderContacts(); guardaNomes();
}
async function atualizaFotoDe(peer) { // pega a foto (e o nome) mais nova de quem estou conversando
  const { data } = await sb.from("profiles").select("avatar,username").eq("id", peer.id).maybeSingle();
  if (data?.username && data.username !== peer.username) await aplicarNome(peer.id, data.username);
  if (data && (data.avatar || null) !== (peer.avatar || null)) { peer.avatar = data.avatar; renderContacts(); if (active === peer) pintarAvatar($("conv-av"), peer, true); }
}
const perfil = { img: null, w: 0, h: 0, zoom: 1, cx: 0.5, cy: 0.5, novo: false };
function desenhaPerfil() {
  const cv = $("perfil-cv"), ctx = cv.getContext("2d");
  if (perfil.img) desenhar(ctx, perfil.img, perfil.w, perfil.h, perfil.zoom, perfil.cx, perfil.cy, LADO);
}
async function mostraFotoAtualNoPerfil() {
  const cv = $("perfil-cv"), ctx = cv.getContext("2d"); ctx.clearRect(0, 0, LADO, LADO);
  perfil.img = null; perfil.novo = false;
  const url = me.avatar ? await fotoUrl(me.avatar) : null;
  if (url) { const im = new Image(); im.src = url; await im.decode().catch(() => {}); ctx.drawImage(im, 0, 0, LADO, LADO); }
  else { ctx.fillStyle = "#3A3F9E"; ctx.fillRect(0, 0, LADO, LADO); ctx.fillStyle = "#fff"; ctx.font = "700 110px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(me.username[0].toUpperCase(), LADO / 2, LADO / 2 + 6); }
  $("perfil-zoom").hidden = true; $("perfil-salvar").hidden = true; $("perfil-remover").hidden = !me.avatar;
  $("perfil-escolher").setAttribute("aria-label", me.avatar ? "Trocar foto" : "Escolher foto"); $("perfil-nome").textContent = "@" + me.username;
}
function msgPerfil(t, ok) { const m = $("perfil-msg"); m.textContent = t; m.className = ok ? "ok" : ""; }
$("menu-foto").onclick = async () => { msgPerfil(""); $("perfil").showModal(); await mostraFotoAtualNoPerfil(); };
$("perfil-escolher").onclick = () => $("perfil-file").click();
$("perfil-file").onchange = async () => {
  const f = $("perfil-file").files[0]; $("perfil-file").value = ""; if (!f) return;
  if (!TIPOS_ENTRADA.test(f.type)) return msgPerfil("Escolha uma imagem (JPG, PNG ou WebP).");
  if (f.size > 20 * 1048576) return msgPerfil("Essa foto é grande demais (máximo 20 MB).");
  try {
    const bmp = await createImageBitmap(f);
    Object.assign(perfil, { img: bmp, w: bmp.width, h: bmp.height, zoom: 1, cx: 0.5, cy: 0.5, novo: true });
  } catch { return msgPerfil("Não consegui abrir essa imagem. Tente outra."); }
  msgPerfil("Arraste para enquadrar e use o zoom.", true);
  const z = $("perfil-zoom"); z.value = 1; z.hidden = false; $("perfil-salvar").hidden = false; $("perfil-remover").hidden = true; desenhaPerfil();
};
$("perfil-zoom").oninput = () => { perfil.zoom = Number($("perfil-zoom").value); desenhaPerfil(); };
{ // arrastar a foto dentro do círculo
  const cv = $("perfil-cv"); let ult = null;
  cv.onpointerdown = (e) => { if (!perfil.novo) return; ult = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = (e) => {
    if (!ult || !perfil.novo) return;
    const lado = Math.min(perfil.w, perfil.h) / perfil.zoom, k = lado / cv.getBoundingClientRect().width; // pixels da foto por pixel da tela
    perfil.cx = Math.min(1, Math.max(0, perfil.cx - ((e.clientX - ult.x) * k) / perfil.w));
    perfil.cy = Math.min(1, Math.max(0, perfil.cy - ((e.clientY - ult.y) * k) / perfil.h));
    ult = { x: e.clientX, y: e.clientY }; desenhaPerfil();
  };
  cv.onpointerup = cv.onpointercancel = () => { ult = null; };
}
async function trocarAvatar(novoPath, blob) { // envia, aponta o perfil para ele e só então apaga o antigo
  const velho = me.avatar;
  if (blob) {
    const up = await sb.storage.from("avatars").upload(novoPath, blob, { contentType: blob.type, upsert: false });
    if (up.error) throw up.error;
  }
  const { error } = await sb.from("profiles").update({ avatar: novoPath }).eq("id", me.id);
  if (error) { if (blob) sb.storage.from("avatars").remove([novoPath]).catch(() => {}); throw error; }
  me.avatar = novoPath;
  if (velho && velho !== novoPath) sb.storage.from("avatars").remove([velho]).catch(() => {});
}
$("perfil-salvar").onclick = async () => {
  const b = $("perfil-salvar"); b.disabled = true; msgPerfil("Salvando…", true);
  try {
    const blob = await codificar($("perfil-cv"));
    if (!blob) throw new Error("grande");
    await trocarAvatar(caminhoNovo(me.id, blob), blob);
    pintarMeu(); await mostraFotoAtualNoPerfil(); msgPerfil("Foto atualizada ✓", true);
  } catch (e) { msgPerfil(limitado(e) ? "Muitas tentativas seguidas. Espere um minuto." : "Não foi possível salvar a foto. Tente de novo."); }
  b.disabled = false;
};
$("perfil-remover").onclick = async () => {
  const b = $("perfil-remover"); b.disabled = true;
  try { await trocarAvatar(null, null); pintarMeu(); await mostraFotoAtualNoPerfil(); msgPerfil("Foto removida.", true); }
  catch { msgPerfil("Não foi possível remover agora. Tente de novo."); }
  b.disabled = false;
};

// ---------- Tela inicial na hora: a lista, a foto de perfil e os pontos vermelhos da última vez ----------
// Ao abrir o site, antes de qualquer consulta ao servidor, pinta o que o aparelho viu da última vez (nomes, horários, não lidas, miniaturas das fotos).
// Os dados de verdade entram depois e trocam isso sem piscar (as miniaturas guardadas também valem na lista nova). Fica só neste navegador.
const chaveSnap = (uid) => "lacre:snap:" + uid;
const miniaturas = new Map(); // caminho da foto -> miniatura pequena (data: URL)
let listaReal = false, snapT = 0;
function miniDe(img) { // desenha a foto já carregada num quadrado pequeno (cortando o excesso) e devolve como texto
  try {
    const w = img.naturalWidth, h = img.naturalHeight; if (!(w > 0 && h > 0)) return null;
    const L = Math.min(w, h), c = document.createElement("canvas"); c.width = c.height = 96;
    c.getContext("2d").drawImage(img, (w - L) / 2, (h - L) / 2, L, L, 0, 0, 96, 96);
    return c.toDataURL("image/jpeg", 0.8);
  } catch { return null; }
}
function miniaturaDe(caminho, no) { // a guardada, ou a gerada agora a partir da foto que está desenhada em `no`
  if (!caminho) return null; if (miniaturas.has(caminho)) return miniaturas.get(caminho);
  const im = no?.querySelector("img"); if (!im || !im.complete) return null;
  const m = miniDe(im); if (m) miniaturas.set(caminho, m); return m;
}
const agendaSnapshot = () => { clearTimeout(snapT); snapT = setTimeout(salvarSnapshot, 700); };
addEventListener("pagehide", () => { clearTimeout(snapT); salvarSnapshot(); }); // fechar ou recarregar logo depois de ler: a foto guardada já sai atualizada
function salvarSnapshot() {
  if (!me || !listaReal) return; // só guarda quando a lista é a de verdade
  try {
    const nos = new Map([...document.querySelectorAll("#contacts button")].map((b) => [b.dataset.grupo || b.dataset.id || "", b.querySelector(".avatar")]));
    const itens = listaConversas().slice(0, SNAP_MAX).map((c) => {
      const a = c.grupo ? c.foto?.p || null : c.avatar || null;
      return { id: c.id, g: !!c.grupo, n: nomeConv(c), m: c.grupo ? c.membros.size : 0, a, th: miniaturaDe(a, nos.get(c.id)), t: ultima.get(c.id) || 0, nl: naoLidas.get(c.id)?.length || 0 };
    });
    const eu = { u: me.username, a: me.avatar || null, th: miniaturaDe(me.avatar || null, $("eu-foto")) };
    const t = textoDoSnapshot({ eu, itens, ponto: { ap: !$("ap-ponto").hidden, mfa: !$("mfa-nudge").hidden } }); if (t) localStorage.setItem(chaveSnap(me.id), t);
  } catch {}
}
function pintarListaRapida(uid) {
  let s = null; try { s = lerSnapshot(localStorage.getItem(chaveSnap(uid))); } catch {}
  if (!s || !s.itens.length) return false;
  for (const x of s.itens) if (x.a && x.th) miniaturas.set(x.a, x.th);
  if (s.eu.a && s.eu.th) miniaturas.set(s.eu.a, s.eu.th);
  const mini = (th, ini) => { const av = el("span", "avatar"); av.textContent = ini; if (th) { const im = el("img"); im.alt = ""; im.src = th; im.draggable = false; av.replaceChildren(im); } return av; };
  $("contacts").dataset.rapido = "1"; $("inbox-empty").hidden = true; $("busca-box").hidden = s.itens.length < 6;
  $("contacts").replaceChildren(...s.itens.map((x) => {
    const li = document.createElement("li"), b = document.createElement("button"), nm = el("span", "who");
    const av = mini(x.th, [...x.n.replace(/^@/, "")][0] || "");
    if (x.g) { av.classList.add("grupo"); if (!x.th) av.textContent = [...x.n][0] || ""; nm.textContent = x.n; const st = el("small", "sub", "grupo · " + contagem(x.m)); nm.append(st); b.dataset.grupo = x.id; }
    else { nm.textContent = "@" + x.n.replace(/^@/, ""); b.dataset.id = x.id; }
    b.append(av, nm);
    const lado = el("span", "lado");
    if (x.t) { const h = el("time", "hora", rotuloHora(x.t)); h.dateTime = new Date(x.t).toISOString(); lado.append(h); }
    if (x.nl) { const u = el("i", "unread num", rotuloNovas(x.nl)); u.title = textoNovas(x.nl); u.setAttribute("aria-label", textoNovas(x.nl)); lado.append(u); b.classList.add("tem-novas"); }
    if (lado.childNodes.length) b.append(lado);
    li.append(b); return li;
  }));
  const f = $("eu-foto"); f.textContent = [...s.eu.u.replace(/^@/, "")][0] || ""; if (s.eu.th) { const im = el("img"); im.alt = ""; im.src = s.eu.th; im.draggable = false; f.replaceChildren(im); }
  $("ap-ponto").hidden = !s.ponto.ap; $("mfa-nudge").hidden = !s.ponto.mfa;
  return true;
}

// ---------- Contatos ----------
function tocaAtiv(id, quando) { const t = typeof quando === "number" ? quando : Date.parse(quando); if (t > (ativ.get(id) || 0)) ativ.set(id, t); }
async function loadContacts() {
  // conversas a dois (as mensagens de grupo ficam de fora: estar num grupo com alguém não cria uma conversa com essa pessoa)
  const [{ data }, { data: doGrupo }] = await Promise.all([
    sb.from("messages").select("sender_id,recipient_id,created_at").is("grupo_id", null).eq("avisar", true).order("created_at", { ascending: false }).limit(200), // (avisar=false são toques automáticos, não conversa)
    sb.from("messages").select("grupo_id,created_at").not("grupo_id", "is", null).order("id", { ascending: false }).limit(200)]); // (as minhas e as dos outros)
  for (const m of data || []) { if (m.sender_id === m.recipient_id) continue; const c = m.sender_id === me.id ? m.recipient_id : m.sender_id; tocaAtiv(c, m.created_at); ultimaDoServidor(c, m.created_at); }
  const { data: todos, error: erroTodos } = await sb.rpc("meus_contatos"); // TODAS as conversas a dois (as 200 mensagens acima só mostram quem falou por último: numa conversa muito cheia os outros sumiam)
  const contatosDoServidor = erroTodos ? [] : (todos || []); for (const r of contatosDoServidor) { tocaAtiv(r.contato, r.ultima); ultimaDoServidor(r.contato, r.ultima); }
  for (const m of doGrupo || []) { tocaAtiv(m.grupo_id, m.created_at); ultimaDoServidor(m.grupo_id, m.created_at); }
  const ids = [...new Set([...(data || []).flatMap((m) => [m.sender_id, m.recipient_id]), ...contatosDoServidor.map((r) => r.contato)])].filter((i) => i !== me.id);
  if (ids.length) {
    const { data: ps } = await sb.from("profiles").select("id,username,public_key,avatar").in("id", ids);
    const vistos = lerLS("nomes") || {}; // nomes que cada contato tinha da última vez: se mudou, aparece o aviso "@antigo agora é @novo"
    for (const p of ps || []) { const antigo = contacts.get(p.id)?.username ?? vistos[p.id]; contacts.set(p.id, p); perfis.set(p.id, p); if (antigo && antigo !== p.username) await aplicarNome(p.id, p.username, antigo); }
    guardaNomes();
  }
  await atualizarGrupos().catch(() => {});
  delete $("contacts").dataset.rapido; listaReal = true;
  renderContacts();
}
$("busca").oninput = () => renderContacts();
const nomeConv = (c) => (c.grupo ? c.nome : c.username);
const listaConversas = () => [...contacts.values(), ...grupos.values()].map((c, i) => ({ c, i, t: ativ.get(c.id) || 0 })).sort((a, b) => b.t - a.t || a.i - b.i).map((x) => x.c); // a mais recente primeiro
function renderContacts() {
  const total = contacts.size + grupos.size;
  if ($("contacts").dataset.rapido && !total) return; // (a lista da última vez continua na tela até as conversas de verdade chegarem: nada de "Ninguém por aqui" no meio do caminho)
  $("inbox-empty").hidden = total > 0;
  $("busca-box").hidden = total < 6; // a busca só aparece quando a lista já é grande
  const q = $("busca-box").hidden ? "" : $("busca").value.trim().replace(/^@/, "").toLowerCase();
  $("contacts").replaceChildren(...listaConversas().filter((p) => !q || nomeConv(p).toLowerCase().includes(q)).map((p) => {
    const li = document.createElement("li"), b = document.createElement("button");
    const av = document.createElement("span"), nm = document.createElement("span");
    nm.className = "who";
    if (p.grupo) { // grupo: inicial do nome num quadrado + quantas pessoas
      av.className = "avatar"; pintarAvatarGrupo(av, p); nm.textContent = p.nome; b.dataset.grupo = p.id;
      const st = document.createElement("small"); st.className = "sub"; st.textContent = "grupo · " + contagem(p.membros.size);
      const on = contaOnline([...p.membros.keys()], me.id, online), dg = digitandoNomes(p); if (dg.length) { st.textContent = DIG.textoDigitando(dg); st.classList.add("digitando"); } else if (on) st.append(el("span", "on", ` · ${on} online`)); // quantos do grupo estão online agora (ou quem está digitando)
      { const np = p.admin ? CV.pedidos.get(p.id)?.length || 0 : 0; if (np) st.append(el("span", "ped", ` · ${np} ${np === 1 ? "pedido" : "pedidos"}`)); }
      nm.append(st);
    } else {
      av.className = "avatar" + (online.has(p.id) ? " on" : ""); pintarAvatar(av, p, true); b.dataset.id = p.id;
      nm.textContent = "@" + p.username;
      const dg = digitandoNomes(p); if (online.has(p.id) || dg.length) { const st = document.createElement("small"); st.textContent = dg.length ? "digitando…" : "online"; if (dg.length) st.className = "digitando"; nm.append(st); }
    }
    b.append(av, nm);
    const t = ultima.get(p.id), n = naoLidas.get(p.id)?.length || 0, lado = el("span", "lado"); // à direita: horário da última mensagem e quantas são novas
    if (t) { const h = el("time", "hora", rotuloHora(t)); h.dateTime = new Date(t).toISOString(); h.title = dataCompleta(t); lado.append(h); }
    if (n) { const u = el("i", "unread num", rotuloNovas(n)); u.title = textoNovas(n); u.setAttribute("aria-label", textoNovas(n)); lado.append(u); b.classList.add("tem-novas"); }
    if (lado.childNodes.length) b.append(lado);
    if (active?.id === p.id) b.setAttribute("aria-current", "true");
    b.onclick = () => open(p);
    li.append(b); return li;
  }));
  agendaSnapshot();
}
$("add-form").onsubmit = async (e) => {
  e.preventDefault();
  const name = $("add-user").value.trim().replace(/^@/, "").toLowerCase();
  const { data: found, error: errBusca } = await sb.rpc("find_user", { p_username: name });
  if (errBusca) return note(limitado(errBusca) ? "Muitas buscas seguidas. Espere um minuto e tente de novo." : "Não foi possível buscar agora. Tente de novo.");
  const data = found?.[0];
  if (!data) return note(`Não encontramos @${name}. Confira se o nome está certinho com seu amigo.`);
  if (data.id === me.id) return note("Esse é você! Chame um amigo.");
  if (!contacts.has(data.id)) contacts.set(data.id, data); perfis.set(data.id, data); tocaAtiv(data.id, Date.now()); $("add-user").value = ""; $("chamar").close(); open(contacts.get(data.id));
};

// ---------- Conversa ----------
const EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const hhmm = (d) => d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

function updateStatus() {
  const g = active?.grupo ? active : null;
  const dg = active ? digitandoNomes(active) : [];
  $("conv-status").hidden = !!g || !(active && (online.has(active.id) || dg.length)); $("conv-status").lastChild.textContent = dg.length ? "digitando…" : "online"; $("conv-status").classList.toggle("digitando", !!dg.length);
  $("conv-sub").hidden = !g; $("conv-sub").classList.toggle("digitando", !!dg.length);
  if (g) $("conv-sub").textContent = dg.length ? DIG.textoDigitando(dg) : resumoMembros([...g.membros.values()], me.id); // grupo: quem participa (ou quem está digitando agora)
  cvPintarBarra();
}
const nomeDe = (id) => (id === me.id ? me.username : (active?.grupo && active.membros.get(id)?.username) || perfis.get(id)?.username || contacts.get(id)?.username || "alguém");
const idDaRef = (re) => (re?.mid ? midParaId.get(re.mid) : re?.id); // a que mensagem DESTA tela uma citação/reação aponta

// "enviada" -> "vista 21:45" (só nas minhas mensagens)
function setReceipt(e) {
  if (!e.mine) return;
  if (active?.grupo) return desenharVistos(e); // em grupo: o selo "quem viu" (ou "enviada" enquanto não se sabe para quem foi)
  const r = reciboDm(e.m, ehAudio(e), (t) => hhmm(new Date(t)), mmss); // enviada → vista → "ouviu até 0:12" → "ouvida"
  e.rcpt.textContent = r.texto; e.rcpt.classList.toggle("read", r.classe === "read"); e.rcpt.classList.toggle("parte", r.classe === "parte");
}
const ehAudio = (e) => e?.content?.type === "media" && e.content.kind === "audio";
function aplicaRecibo(e, r) { // o que o servidor diz que a outra pessoa já fez com a minha mensagem (leu, ouviu até onde, ouviu tudo)
  const n = juntarRecibo(e.m, r); let mudou = false;
  for (const k of ["read_at", "ouvido_ate", "ouvido_tudo", "ouvido_em"]) if (e.m[k] !== n[k]) { e.m[k] = n[k]; mudou = true; }
  if (mudou) setReceipt(e);
}
// ---------- Quem viu (e quem ouviu) a minha mensagem no grupo (design "Lacre com anel") ----------
// Um selo na linha da hora: um anel com uma parte por pessoa e "k/n". Texto: rosa = viu. Áudio: rosa = só viu, âmbar = ouviu um trecho, verde = ouviu tudo.
// Fecha em verde com "todos" quando todos viram (texto) ou ouviram tudo (áudio). Tocar mostra quem, e quando (e, no áudio, até onde cada um ouviu).
// Os dados vêm das linhas que EU enviei (uma por aparelho de cada pessoa): o banco guarda quando cada uma foi lida e, nos áudios, até onde foi ouvida.
function anelSvg(r, tam, esp = 3) {
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), arcos = arcosDoAnel(r), m = arcos.length;
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", tam); svg.setAttribute("height", tam); svg.setAttribute("aria-hidden", "true"); svg.classList.add("anel");
  const R = 9.5, passo = 360 / (m || 1), folga = m > 1 ? Math.min(34, passo * 0.28) : 0, pt = (g) => `${(12 + R * Math.sin((g * Math.PI) / 180)).toFixed(2)} ${(12 - R * Math.cos((g * Math.PI) / 180)).toFixed(2)}`;
  arcos.forEach((est, i) => {
    const p = document.createElementNS(ns, "path"), g0 = i * passo + folga / 2, g1 = (i + 1) * passo - folga / 2;
    p.setAttribute("d", m === 1 ? `M12 ${12 - R}A${R} ${R} 0 1 1 11.99 ${12 - R}` : `M${pt(g0)}A${R} ${R} 0 ${g1 - g0 > 180 ? 1 : 0} 1 ${pt(g1)}`);
    p.setAttribute("fill", "none"); p.setAttribute("stroke-width", esp); p.setAttribute("stroke-linecap", "round"); p.setAttribute("class", "a " + est); svg.append(p);
  });
  const c = document.createElementNS(ns, "circle"); c.setAttribute("cx", 12); c.setAttribute("cy", 12); c.setAttribute("r", 5.2);
  if (r.k > 0) { c.setAttribute("class", "miolo"); svg.append(c); } else { c.setAttribute("fill", "none"); c.setAttribute("class", "miolo vazio"); svg.append(c); }
  if (r.todos) { const t = document.createElementNS(ns, "path"); t.setAttribute("d", "M9.6 12.2l1.7 1.7 3.2-3.5"); t.setAttribute("fill", "none"); t.setAttribute("class", "tiquinho"); t.setAttribute("stroke-width", 1.7); t.setAttribute("stroke-linecap", "round"); t.setAttribute("stroke-linejoin", "round"); svg.append(t); }
  return svg;
}
let vistoAberto = null;
function desenharVistos(e) {
  const r = e.rcpt; r.classList.remove("read", "parte");
  if (!e.quem || !e.quem.size) { r.textContent = "enviada"; r.classList.remove("vistos", "todos"); r.removeAttribute("role"); r.removeAttribute("tabindex"); r.removeAttribute("aria-label"); return; }
  const au = ehAudio(e), s = resumoVistos(e.quem, au);
  r.classList.add("vistos"); r.classList.toggle("todos", s.todos); r.classList.toggle("audio", au); r.replaceChildren(anelSvg(s, 15), el("span", null, textoVistos(s)));
  r.setAttribute("role", "button"); r.tabIndex = 0; r.setAttribute("aria-label", `${textoLongoVistos(s, au)}. Toque para ver quem`);
  if (!r.dataset.lig) {
    r.dataset.lig = "1";
    r.addEventListener("pointerdown", (ev) => ev.stopPropagation()); // tocar no selo não é "segurar" nem "arrastar para responder"
    r.addEventListener("click", (ev) => { ev.stopPropagation(); ev.preventDefault(); abrirVistos(e); });
    r.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ev.stopPropagation(); abrirVistos(e); } });
  }
  if (vistoAberto === e && $("visto-grupo").open) desenharJanelaVistos();
}
function abrirVistos(e) { vistoAberto = e; desenharJanelaVistos(); if (!$("visto-grupo").open) $("visto-grupo").showModal(); }
function desenharJanelaVistos() {
  const e = vistoAberto; if (!e?.quem?.size) return $("visto-grupo").close();
  const au = ehAudio(e), s = resumoVistos(e.quem, au), corpo = $("visto-corpo"), dur = Number(e.content?.dur) || 0;
  const topo = el("div", "vt-topo"), tx = el("div"); topo.classList.toggle("todos", s.todos);
  tx.append(el("b", null, textoLongoVistos(s, au)), el("small", null, "enviada às " + hhmm(new Date(e.m.created_at)))); topo.append(anelSvg(s, 46, 2.6), tx);
  const barra = el("div", "vt-barra"); arcosDoAnel(s, 12).forEach((est) => barra.append(el("i", est)));
  const pessoa = (id, hora, classe) => {
    const li = el("div", "vt-pessoa" + (classe === "falta" ? " falta" : "")), av = el("span", "avatar mini"); pintarAvatar(av, active?.membros?.get(id) || perfis.get(id) || contacts.get(id) || { username: nomeDe(id), avatar: null });
    li.append(av, el("span", "nm", "@" + nomeDe(id)), el("span", "hr " + classe, hora)); return li;
  };
  const quando = (t) => (t ? rotuloHora(Date.parse(t)) : "");
  const lista = el("div", "vt-lista"), secao = (txt) => lista.append(el("div", "vt-secao", txt)); let primeira = true;
  const bloco = (titulo, itens, fazer) => { if (!itens.length) return; if (titulo) { if (!primeira) secao(titulo); else if (au) secao(titulo); } for (const x of itens) lista.append(fazer(x)); primeira = false; };
  if (au) { // áudio: ouviram tudo (só diz que ouviu), ouviram um trecho (até onde), só viram, e quem falta
    bloco("Ouviram", s.tudo, (x) => pessoa(x.id, "ouviu · " + quando(x.t), "tudo"));
    bloco("Ouviram um trecho", s.parte, (x) => pessoa(x.id, "ouviu até " + mmss(x.ate) + (dur ? " de " + mmss(dur) : ""), "parte"));
    bloco("Só viram", s.viu, (x) => pessoa(x.id, "viu · " + quando(x.t), "viu"));
  } else bloco("", s.vistos, (x) => pessoa(x.id, quando(x.t), "tudo"));
  if (s.faltam.length) { if (!primeira) secao("Ainda não viram"); for (const id of s.faltam) lista.append(pessoa(id, "ainda não", "falta")); }
  corpo.replaceChildren(topo, barra, lista);
}
{ const d = $("visto-grupo"); d.addEventListener("click", (ev) => { const r = d.getBoundingClientRect(); if (ev.clientY < r.top || ev.clientY > r.bottom || ev.clientX < r.left || ev.clientX > r.right) d.close(); }); d.addEventListener("close", () => { vistoAberto = null; }); }
const entradaPorInstante = (iso) => { const t = Date.parse(iso); if (!Number.isFinite(t)) return null; for (const x of msgs.values()) if (x.mine && Date.parse(x.m.created_at) === t) return x; return null; };
function marcarVistaDoGrupo(row) { // chegou, em tempo real, a leitura (ou a escuta) de uma pessoa do grupo
  if (!active?.grupo || active.id !== row?.grupo_id || (!row.read_at && !Number.isFinite(row.ouvido_ate)) || typeof row.recipient_id !== "string" || row.recipient_id === me.id) return;
  const e = entradaPorInstante(row.created_at); if (!e) return;
  if (!e.quem) e.quem = new Map(); if (somarLinha(e.quem, row, me.id)) setReceipt(e);
}
function aplicarVistosDoGrupo(g, linhas, cortado = false) { // o que o servidor sabe agora (conferência ao abrir e a verificação periódica)
  if (active !== g) return;
  for (const l of lotesGrupo(linhas, cortado, me.id)) { const e = msgs.get(l.id) || entradaPorInstante(l.created_at); if (e?.mine && l.quem?.size) { e.quem = l.quem; setReceipt(e); } }
}
async function conferirVistasDoGrupo(g) {
  const recente = (e) => Date.now() - Date.parse(e.m.created_at) < 7 * 864e5; // (mensagens de mais de uma semana não são mais conferidas a cada 30 s)
  if (![...msgs.values()].some((e) => e.mine && recente(e) && (!e.quem || !resumoVistos(e.quem, ehAudio(e)).todos))) return; // tudo já visto (ou ouvido) por todos: nada a conferir
  const { data, error } = await sb.from("messages").select("id,created_at,recipient_id,read_at,ouvido_ate,ouvido_tudo,ouvido_em").eq("grupo_id", g.id).eq("sender_id", me.id).order("id", { ascending: false }).limit(400);
  if (error || active !== g) return; aplicarVistosDoGrupo(g, data, (data || []).length === 400);
}

// Mensagens novas viajam como texto simples; só viram JSON quando precisam (mídia, ou texto que começa com "{")
function unpack(s) {
  if (s.startsWith('{"v":1')) {
    try { const o = JSON.parse(s); if (o.type === "text") return { type: "text", text: String(o.text) }; if (o.type === "media") return o; } catch {}
  }
  return { type: "text", text: s };
}
const sizeLabel = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB");

// baixa o arquivo cifrado, decifra e devolve uma URL local (nunca sai do navegador decifrado)
const mediaCache = new Map(), stickerBytes = new Map();
const OK_MIME = { image: ["image/jpeg", "image/png", "image/webp"], sticker: ["image/png", "image/webp", "image/gif"], video: ["video/mp4", "video/quicktime"], audio: ["audio/mp4", "audio/mpeg", "audio/wav", "audio/webm"] };
const OK_PATH = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\/[A-Za-z0-9._-]{1,80}$/;
// o tipo vem da mensagem (quem enviou controla): só aceitamos tipos de imagem/vídeo, nunca text/html
const safeMime = (c) => { const l = OK_MIME[c.kind === "video" ? "video" : c.kind === "audio" ? "audio" : c.kind === "sticker" ? "sticker" : "image"]; return l.includes(c.mime) ? c.mime : l[0]; };
async function bytesDaMidia(c) { // os bytes já abertos (decifrados) de uma mídia: o que a transcrição precisa (a política de segurança não deixa ler blob: por fetch)
  if (typeof c.path !== "string" || !OK_PATH.test(c.path) || typeof c.key !== "string" || typeof c.iv !== "string") throw new Error("midia invalida");
  let enc = await getBlob(me.id, c.path).catch(() => null), bytes = null;
  if (enc) { try { bytes = await openBytes(enc, c.key, c.iv); } catch { enc = null; } }
  if (!bytes) { const { data, error } = await sb.storage.from("media").download(c.path); if (error) throw error; enc = new Uint8Array(await data.arrayBuffer()); bytes = await openBytes(enc, c.key, c.iv); putBlob(me.id, c.path, enc).catch(() => {}); }
  return bytes;
}
async function loadMedia(c) {
  if (typeof c.path !== "string" || !OK_PATH.test(c.path) || typeof c.key !== "string" || typeof c.iv !== "string") throw new Error("midia invalida");
  if (mediaCache.has(c.path)) return mediaCache.get(c.path);
  let enc = await getBlob(me.id, c.path).catch(() => null), bytes = null, doCache = false;
  if (enc) { try { bytes = await openBytes(enc, c.key, c.iv); } catch { delBlob(me.id, c.path).catch(() => {}); enc = null; } } // cópia local estragada: baixa de novo
  if (!bytes) {
    const { data, error } = await sb.storage.from("media").download(c.path);
    if (error) throw error;
    enc = new Uint8Array(await data.arrayBuffer()); bytes = await openBytes(enc, c.key, c.iv); doCache = true; // (vídeos só entram no cache se couberem no limite por arquivo, de 8 MB)
  }
  if (doCache) putBlob(me.id, c.path, enc).catch(() => {}); // fica no aparelho: da próxima vez não baixa
  const url = URL.createObjectURL(new Blob([bytes], { type: safeMime(c) }));
  if (c.kind === "sticker") stickerBytes.set(c.path, bytes); // a política de segurança não deixa ler blob: por fetch; guardamos os bytes para "Salvar figurinha"
  mediaCache.set(c.path, url); return url;
}
// quem recebe uma figurinha pode guardá-la na própria lista
function botaoSalvarFigurinha(path) {
  const b = el("button", "stk-save", "Salvar figurinha"); b.type = "button";
  b.onclick = async () => {
    b.disabled = true;
    try {
      const bytes = stickerBytes.get(path); if (!bytes) throw new Error("sem bytes");
      const r = await figurinhas().salvarRecebida(bytes);
      b.textContent = r === "ok" ? "Salva ✓" : r === "repetida" ? "Você já tem" : r === "cheia" ? "Lista cheia" : "Não deu";
    } catch { b.textContent = "Não deu"; }
  };
  return b;
}
// ---------- Tocador de áudio (próprio: a duração vem da mensagem, porque gravações do navegador não trazem duração) ----------
let tocando = null, relatarTocando = null;
addEventListener("pagehide", () => { try { relatarTocando?.(); } catch {} }); // fechou a página ouvindo: avisa até onde chegou
const mmss = (n) => { n = Math.max(0, Math.round(Number(n) || 0)); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`; };
// O próximo áudio logo ABAIXO (mensagens de áudio seguidas, de quem for): ao terminar um, o seguinte toca sozinho; um texto, foto etc. no meio encerra a sequência.
// Quem o aparelho não toca (formato sem suporte) é pulado. Devolve o botão "Ouvir áudio" (ainda não baixado) ou o player já pronto.
function proximoAudio(box) {
  let w = box.closest(".msg")?.nextElementSibling;
  while (w?.classList.contains("msg")) {
    const m = w.querySelector(".media.audio"); if (!m) return null;
    const btn = m.querySelector("button.audio-ph"), play = m.querySelector(".player .play");
    if (btn || play) return { btn, play };
    w = w.nextElementSibling;
  }
  return null;
}
function playerAudio(url, dur, { auto = false, msgId = null } = {}) {
  const box = el("div", "player"), btn = el("button", "play"), barra = el("div", "barra"), prog = el("i"), tempo = el("span", "tempo", `0:00 / ${mmss(dur)}`);
  btn.type = "button"; btn.setAttribute("aria-label", "Tocar áudio");
  barra.append(prog); box.append(btn, barra, tempo);
  barra.tabIndex = 0; barra.setAttribute("role", "slider"); barra.setAttribute("aria-label", "Posição do áudio"); barra.setAttribute("aria-valuemin", "0");
  const a = new Audio(url); a.preload = "metadata";
  // Escuta: só para áudio de OUTRA pessoa (msgId): conta o que a pessoa realmente ouviu (seguido, sem pular) e avisa o servidor, para quem enviou ver "ouviu até…" / "ouviu".
  const esc = msgId != null ? new Escuta(dur) : null; let ultRel = null, ultEnvio = 0;
  const relatar = (forcar = false) => {
    const r = esc?.relato(); if (!r) return;
    if (!forcar && ultRel && r.ate - ultRel.ate < 5 && r.tudo === ultRel.tudo) return; // (só avisa a cada 5 s de avanço, ou quando termina)
    if (!forcar && Date.now() - ultEnvio < 4000) return;
    if (ultRel && r.ate === ultRel.ate && r.tudo === ultRel.tudo) return;
    const antes = ultRel; ultRel = r; ultEnvio = Date.now();
    Promise.resolve(sb.rpc("marcar_ouvida", { p_id: msgId, p_ate: r.ate, p_tudo: r.tudo })).then(({ error }) => { if (error) ultRel = antes; }).catch(() => { ultRel = antes; }); // (se falhar, tenta de novo no próximo aviso)
  };
  if (esc) a.addEventListener("playing", () => { relatarTocando = () => relatar(true); });
  const total = () => (Number.isFinite(a.duration) && a.duration > 0 ? a.duration : dur) || 0;
  let arrasta = null; // posição (em segundos) enquanto o dedo está arrastando a barra
  const pinta = () => {
    const t = total(), atual = arrasta ?? a.currentTime;
    prog.style.width = t ? Math.min(100, (atual / t) * 100) + "%" : "0%"; tempo.textContent = `${mmss(atual)} / ${mmss(t)}`;
    barra.setAttribute("aria-valuemax", String(Math.round(t))); barra.setAttribute("aria-valuenow", String(Math.round(atual))); barra.setAttribute("aria-valuetext", `${mmss(atual)} de ${mmss(t)}`);
  };
  a.ontimeupdate = () => { if (arrasta === null) pinta(); if (esc) { esc.tempo(a.currentTime); relatar(); } };
  a.onseeking = () => esc?.salto(); // (pular na barra não conta como ouvir)
  let preparou = false;
  a.onplay = () => { btn.classList.add("on"); btn.setAttribute("aria-label", "Pausar áudio"); if (!preparou) { preparou = true; proximoAudio(box)?.btn?.preparar?.(); } }; // (enquanto este toca, o próximo já é baixado e aberto: sem pausa entre eles)
  a.onpause = () => { btn.classList.remove("on"); btn.setAttribute("aria-label", "Tocar áudio"); if (esc && !a.ended) { esc.salto(); relatar(true); } };
  a.onended = () => {
    if (esc) { esc.fim(); relatar(true); }
    a.currentTime = 0; pinta(); if (tocando === a) tocando = null;
    const prox = proximoAudio(box); if (!prox) return;
    if (prox.play) { if (!prox.play.classList.contains("on")) prox.play.click(); } else if (!prox.btn.disabled) prox.btn.click(); // o seguinte começa sozinho
  };
  a.onerror = () => { tempo.textContent = "Este aparelho não toca este formato"; };
  const toca = () => { if (tocando && tocando !== a) tocando.pause(); tocando = a; return a.play().catch(() => { tempo.textContent = "Toque de novo para ouvir"; }); };
  btn.onclick = () => (a.paused ? toca() : a.pause());
  // Gravações do navegador (WebM) chegam sem duração: o primeiro pulo "pergunta" a duração real ao navegador, antes de buscar.
  const prepara = () => new Promise((ok) => {
    if (Number.isFinite(a.duration)) return ok();
    const volta = a.currentTime, fim = () => { a.removeEventListener("durationchange", fim); a.currentTime = volta; ok(); };
    a.addEventListener("durationchange", fim); a.currentTime = 1e101; setTimeout(fim, 1500);
  });
  async function vaiPara(seg) { await prepara(); a.currentTime = Math.min(Math.max(0, seg), Math.max(0, total() - 0.05)); pinta(); }
  const secDoPonto = (e) => { const r = barra.getBoundingClientRect(); return total() * Math.min(1, Math.max(0, (e.clientX - r.left) / (r.width || 1))); };
  barra.addEventListener("pointerdown", (e) => {
    e.stopPropagation(); // arrastar a barra não é "responder" nem "segurar a mensagem"
    if (e.button > 0 || !total()) return;
    barra.setPointerCapture(e.pointerId); barra.classList.add("arrastando"); arrasta = secDoPonto(e); pinta();
  });
  barra.addEventListener("pointermove", (e) => { if (arrasta !== null) { arrasta = secDoPonto(e); pinta(); } });
  const solta = async (e) => {
    if (arrasta === null) return; const alvo = e.type === "pointercancel" ? null : secDoPonto(e);
    arrasta = null; barra.classList.remove("arrastando"); if (alvo !== null) await vaiPara(alvo); else pinta();
  };
  barra.addEventListener("pointerup", solta); barra.addEventListener("pointercancel", solta);
  barra.addEventListener("click", (e) => e.stopPropagation());
  barra.addEventListener("keydown", (e) => {
    const passo = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -15, PageUp: 15 }[e.key];
    if (passo !== undefined) { e.preventDefault(); vaiPara(a.currentTime + passo); }
    else if (e.key === "Home") { e.preventDefault(); vaiPara(0); } else if (e.key === "End") { e.preventDefault(); vaiPara(total()); }
  });
  pinta();
  if (auto) toca();
  return box;
}

function mediaBlock(c, mine, msgId = null) {
  const box = el("div", "media");
  const w = Number(c.w), h = Number(c.h), okDims = w > 0 && h > 0 && w < 20000 && h < 20000;
  box.style.setProperty("--ar", c.kind === "video" ? "16/9" : okDims ? `${Math.round(w)}/${Math.round(h)}` : "4/3");
  const fail = () => box.replaceChildren(el("div", "ph", "Não foi possível abrir este arquivo."));
  if (c.kind === "image") {
    const ph = el("div", "ph", "Carregando foto…"); box.append(ph);
    loadMedia(c).then((url) => {
      const img = new Image(); img.alt = c.caption || "Foto enviada";
      img.onload = () => ph.replaceWith(img); img.onerror = fail; img.src = url;
      img.onclick = () => abrirViewer(url, "Foto ampliada", { origem: img });
    }).catch(fail);
  } else if (c.kind === "sticker") {
    box.classList.add("sticker"); const ph = el("div", "ph", "…"); box.append(ph);
    const salvar = mine ? null : botaoSalvarFigurinha(c.path); if (salvar) { salvar.classList.add("stk-sem-imagem"); box.append(salvar); } // (o botão já ocupa o seu lugar, só invisível: a lista não muda de altura quando a figurinha carrega e a tela não "balança" enquanto se rola)
    loadMedia(c).then((url) => {
      const img = new Image(); img.alt = "Figurinha"; img.draggable = false;
      img.onload = () => { ph.replaceWith(img); salvar?.classList.remove("stk-sem-imagem"); }; img.onerror = fail; img.src = url;
    }).catch(fail);
  } else if (c.kind === "musica") {
    const m = limpaMusica(c); if (!m) { fail(); return box; } box.classList.add("musica"); const capaC = { ...m.capa, kind: "image" }, audioC = { ...m.audio, kind: "audio" };
    box.append(cartaoMusica(m, { capaUrl: () => loadMedia(capaC), audioUrl: () => loadMedia(audioC), preparar: () => loadMedia(audioC).catch(() => {}) }));
  } else if (c.kind === "audio") {
    box.classList.add("audio");
    const dur = Math.min(3600, Math.max(0, Number(c.dur) || 0));
    if (!new Audio().canPlayType(safeMime(c))) box.append(el("div", "ph audio-ph", "Este aparelho não toca este formato de áudio."));
    else if (mediaCache.has(c.path)) box.append(playerAudio(mediaCache.get(c.path), dur, { msgId }));
    else {
      const btn = el("button", "ph audio-ph", `Ouvir áudio · ${mmss(dur)} · ${sizeLabel(Number(c.size) || 0)}`); btn.type = "button";
      btn.preparar = () => { if (typeof c.path === "string" && OK_PATH.test(c.path)) loadMedia(c).catch(() => {}); }; // (baixa e abre o arquivo antes, para o encadeamento sem pausa)
      btn.onclick = async () => {
        btn.disabled = true; btn.textContent = "Carregando áudio…";
        try { box.replaceChildren(playerAudio(await loadMedia(c), dur, { auto: true, msgId })); } catch { fail(); }
      };
      box.append(btn);
      // se o áudio já está guardado neste aparelho, o player aparece pronto: é só tocar (nada para baixar)
      if (typeof c.path === "string" && OK_PATH.test(c.path)) hasBlob(me.id, c.path).then(async (ok) => { if (ok && btn.isConnected) { try { const u = await loadMedia(c); if (btn.isConnected) box.replaceChildren(playerAudio(u, dur, { msgId })); } catch {} } }).catch(() => {});
    }
  } else {
    const tam = sizeLabel(Number(c.size) || 0), btn = el("button", "ph", `Tocar para carregar o vídeo · ${tam}`); btn.type = "button";
    const abre = async () => {
      btn.disabled = true; btn.textContent = "Carregando vídeo…";
      try {
        const v = document.createElement("video"); v.controls = true; v.playsInline = true; v.preload = "metadata";
        v.src = await loadMedia(c); btn.replaceWith(v);
      } catch { fail(); }
    };
    btn.onclick = abre; box.append(btn);
    // se o vídeo já está guardado neste aparelho, ele aparece pronto quando chega à tela (nada para baixar, nem para tocar)
    if (typeof c.path === "string" && OK_PATH.test(c.path)) hasBlob(me.id, c.path).then((ok) => {
      if (!ok || !btn.isConnected || btn.disabled) return;
      btn.textContent = `Abrir o vídeo · ${tam}`;
      if ("IntersectionObserver" in window) { // só abre os que aparecem na tela (decifrar um vídeo grande custa memória)
        const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); if (btn.isConnected && !btn.disabled) abre(); } }, { rootMargin: "150px" });
        io.observe(btn);
      }
    }).catch(() => {});
  }
  return box;
}

// ---------- Vídeos curtos (YouTube Shorts, Instagram Reels, TikTok) ----------
// Nada é contatado enquanto a pessoa não tocar. Ao tocar, a rede vê o IP, o aparelho e qual vídeo foi aberto (nunca a conversa): por isso há um aviso na primeira vez de cada rede.
// O player roda numa moldura isolada: sem os cookies de login (credentialless), sem dizer de que página veio (referrer), sem permissões e sem acesso ao Lacre.
const lembrarVideo = (rede) => { try { return localStorage.getItem("lacre:video:" + rede) === "1"; } catch { return false; } };
function cartaoVideo(vl) {
  const b = el("button", "vcard " + vl.cor); b.type = "button"; b.setAttribute("aria-label", `Assistir o vídeo do ${vl.nome} aqui no Lacre`);
  const r = el("span", "rede"); r.append(el("i"), document.createTextNode(vl.nome));
  b.append(r, el("span", "vplay"), el("span", "vdica", "Toque para assistir aqui"));
  b.onclick = async (ev) => { ev.stopPropagation(); await abrirVideo(vl); };
  return b;
}
function quadroDoVideo(vl) {
  const f = document.createElement("iframe");
  f.setAttribute("credentialless", ""); f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox");
  f.setAttribute("referrerpolicy", vl.rede === "yt" ? "strict-origin" : "no-referrer"); // (o YouTube recusa o player sem saber o site; os outros não precisam)
  f.setAttribute("allow", "autoplay; fullscreen; picture-in-picture"); f.setAttribute("allowfullscreen", ""); f.setAttribute("title", "Vídeo do " + vl.nome); f.setAttribute("loading", "eager"); f.src = vl.embed;
  return f;
}
async function abrirVideo(vl) {
  if (!lembrarVideo(vl.rede)) {
    const r = await choose(`Assistir aqui? O ${vl.site} vai ver`, `Ao assistir, o ${vl.site} vai ver o seu endereço de internet (IP), o seu aparelho e qual vídeo você abriu. Ele não vê a conversa, nem quem mandou o link, e não recebe o seu login. Se preferir, abra o link fora do Lacre.`, [
      { label: "Assistir aqui", value: "uma", cls: "primary" }, { label: `Assistir e não perguntar de novo para o ${vl.site}`, value: "sempre", cls: "ghost" }, { label: "Cancelar", value: "", cls: "ghost" }]);
    if (!r) return; if (r === "sempre") { try { localStorage.setItem("lacre:video:" + vl.rede, "1"); } catch {} }
  }
  const d = $("video-view"); $("vv-rede-txt").textContent = vl.nome; d.querySelector(".rede").className = "rede";
  $("vv-url").textContent = vl.url.replace(/^https:\/\/(www\.)?/, ""); $("vv-abrir").href = vl.url; $("vv-abrir-txt").textContent = "Abrir no " + vl.site;
  $("vv-quadro").replaceChildren(quadroDoVideo(vl)); d.showModal();
}
$("video-view").addEventListener("close", () => $("vv-quadro").replaceChildren()); // fechar para o vídeo (a moldura some)
$("vv-fechar").onclick = () => $("video-view").close();
$("video-view").addEventListener("click", (e) => { if (e.target === $("video-view")) $("video-view").close(); });

// ----- cor e foto de cada pessoa nas mensagens do grupo -----
function aplicarCor(wrap) {
  const st = estilosDaCor(active?.membros?.get(wrap.dataset.de)?.cor); if (!st) { wrap.classList.remove("cor"); return; }
  for (const [v, k] of [["--mc-bg", "bg"], ["--mc-bd", "bd"], ["--mc-n", "nome"], ["--mc-f", "forte"]]) { wrap.style.setProperty(v, st.claro[k]); wrap.style.setProperty(v + "-e", st.escuro[k]); }
  wrap.classList.add("cor");
}
function reavaliarAvatar(w) { // a foto só aparece na última mensagem seguida da mesma pessoa
  const slot = w?.querySelector?.(":scope > .line > .ava-slot"); if (!slot) return;
  const prox = w.nextElementSibling; slot.classList.toggle("oculto", !!(prox?.classList.contains("msg") && prox.dataset.de === w.dataset.de));
}
function repintarCoresGrupo() { // alguém trocou de cor, de foto ou entrou: as mensagens já na tela acompanham
  if (!active?.grupo) return;
  for (const w of $("messages").querySelectorAll(".msg.grupo-msg")) {
    if (!w.querySelector(".bubble.err")) aplicarCor(w);
    const av = w.querySelector(".ava-slot .avatar"), p = active.membros.get(w.dataset.de); if (av && p && (av.dataset.foto || "") !== (p.avatar || "")) pintarAvatar(av, p);
  }
}
function pintaMencoes(vis, text) {
  const pedacos = partirTexto(text, [...(active?.membros?.values() ?? [])]); if (!pedacos.some((x) => x.id)) return;
  vis.replaceChildren(...pedacos.map((x) => { if (!x.id) return document.createTextNode(x.t); const sp = el("span", "mencao" + (x.id === me.id ? " eu" : ""), x.t); return sp; }));
  if (pedacos.some((x) => x.id === me.id)) vis.closest(".bubble")?.classList.add("cita-eu");
}
function addMessage(m, content, { err = false, animate = false, em = null, descer = false } = {}) { // descer: a mensagem que EU acabei de enviar sempre leva a tela até ela; as outras só se a pessoa já estava perto do fim (senão a tela puxava de volta quem subia para reler)
  if (typeof content === "string") content = { type: "text", text: content };
  const apagada = content.type === "deleted";
  const media = content.type === "media" && !err;
  const text = apagada ? "Mensagem apagada" : String(content.type === "media" ? content.caption ?? "" : content.text ?? "");
  const mine = m.sender_id === me.id, at = new Date(m.created_at), emGrupo = !!active?.grupo;
  if (active) marcaUltima(active.id, m.created_at); // (a lista mostra a hora da última mensagem que aparece aqui)
  const wrap = el("div", "msg" + (mine ? " mine" : "")), line = el("div", "line"); wrap.dataset.de = m.sender_id;
  if (ehMid(content.mid) && !midParaId.has(content.mid)) midParaId.set(content.mid, m.id); // (grupo e conversa a dois no formato por aparelho: a mensagem se identifica pelo mid)
  const b = el("div", "bubble" + (mine ? " mine" : "") + (err ? " err" : "") + (media ? " has-media" : "") + (media && content.kind === "sticker" ? " sticker" : "") + (media && content.kind === "musica" ? " musica-bolha" : "") + (apagada ? " apagada" : ""));
  const label = media ? (content.kind === "sticker" ? "Figurinha enviada. " : content.kind === "video" ? "Vídeo enviado. " : content.kind === "audio" ? "Áudio enviado. " : content.kind === "musica" ? "Música enviada: " + textoMusica(content) + ". " : "Foto enviada. ") : "";
  const re = limpaCitacao(content.re), alvo = re ? idDaRef(re) : undefined, original = alvo != null ? msgs.get(alvo) : undefined;
  const citado = re ? exibir(re, original, { me: me.id, peer: emGrupo ? (re.from && re.from !== me.id ? re.from : undefined) : active?.id }) : null;
  const quemCitado = citado?.autor === "mine" ? "Você" : citado?.autor === "theirs" ? "@" + (emGrupo ? nomeDe(original?.m.sender_id ?? re.from) : active.username) : "Mensagem";
  let autor = null; // em grupo: quem escreveu (só na primeira de uma sequência da mesma pessoa)
  if (emGrupo && !mine) { const ant = em ? em.previousElementSibling : $("messages").lastElementChild; if (!(ant?.classList.contains("msg") && ant.dataset.de === m.sender_id)) autor = autorEl(m.sender_id); }
  const sr = el("span", "sr", (emGrupo && !mine ? `@${nomeDe(m.sender_id)}: ` : "") + (citado ? `Em resposta a ${quemCitado}: ${citado.rotulo}. ` : "") + label + text), vis = el("span", "vis", text), meta = el("div", "meta");
  vis.setAttribute("aria-hidden", "true");
  const tm = el("time", null, hhmm(at)); tm.dateTime = at.toISOString();
  const rcpt = el("span", "rcpt"); meta.append(tm, rcpt);
  if (citado) {
    const q = el("button", "quote" + (citado.original ? "" : " sem-original")); q.type = "button";
    q.append(el("span", "q-who", quemCitado), el("span", "q-text", citado.rotulo));
    q.setAttribute("aria-label", `Mensagem citada de ${quemCitado}: ${citado.rotulo}. Ir para a mensagem`);
    q.onclick = () => irPara(alvo); q.dataset.re = String(alvo ?? "");
    b.append(q);
  }
  if (autor) { autor.setAttribute("aria-hidden", "true"); b.prepend(autor); }
  if (media) b.append(mediaBlock(content, mine, mine ? null : m.id));
  if (media && content.kind === "audio" && typeof content.path === "string" && OK_PATH.test(content.path)) b.append(blocoTranscricao(content));
  b.append(sr, vis, meta); line.append(b);
  if (!err && !apagada && content.type === "text") { const vl = acharVideoLink(content.text); if (vl) { b.classList.add("has-video"); b.insertBefore(cartaoVideo(vl), meta); } } // link de Shorts/Reels/TikTok: cartão que abre o vídeo aqui
  if (!err) { // botão "⌄" ao passar o mouse (só em aparelhos com mouse); fica fora do balão e não ocupa espaço
    const op = el("button", "msg-opcoes"); op.type = "button"; op.tabIndex = -1; op.setAttribute("aria-label", "Mais opções da mensagem");
    { const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) svg.setAttribute(k, v);
      const pa = document.createElementNS(ns, "path"); pa.setAttribute("d", "M6 9l6 6 6-6"); svg.append(pa); op.append(svg); }
    op.onclick = (ev) => { ev.stopPropagation(); abrirPicker(wrap, m.id); }; line.append(op);
  }
  const rx = el("div", "rx");
  wrap.append(line, rx);
  if (!err) gestosMensagem(wrap, line, b, m.id);
  const colar = !em && !semPuxar && (descer || $("messages").classList.contains("carregando") || pertoDoFim()); // (medido ANTES de entrar: a própria mensagem nova já aumentaria a lista)
  if (em) em.replaceWith(wrap); else $("messages").append(wrap);
  if (emGrupo && !mine) { // em grupo: a foto de quem escreveu fica ao lado da ÚLTIMA mensagem de cada sequência, e o balão leva a cor da pessoa
    wrap.classList.add("grupo-msg"); const slot = el("span", "ava-slot oculto"), av = el("span", "avatar mini");
    pintarAvatar(av, active.membros.get(m.sender_id) || { username: nomeDe(m.sender_id), avatar: null }); slot.append(av); line.insertBefore(slot, b); if (!err) aplicarCor(wrap);
  }
  if (emGrupo) { reavaliarAvatar(wrap); if (wrap.previousElementSibling) reavaliarAvatar(wrap.previousElementSibling); }
  const e = { m, mine, rcpt, rx, wrap, content: err ? null : content }; msgs.set(m.id, e); if (!apagada) setReceipt(e);
  if (emGrupo && !err && !apagada) marcarDestaque(wrap, content.mid, m.sender_id);
  if (emGrupo && !err && !apagada && text) { // em grupo: "@nome" de quem está no grupo fica em destaque (o seu, mais forte)
    if (animate) { b.classList.add("deciphering"); reveal(vis, text, () => { b.classList.remove("deciphering"); pintaMencoes(vis, text); }); } else pintaMencoes(vis, text);
  } else if (animate && !err && text) { b.classList.add("deciphering"); reveal(vis, text, () => b.classList.remove("deciphering")); }
  if (colar) $("messages").scrollTop = 1e9; // (trocar uma mensagem por "Mensagem apagada" não puxa a tela para o fim, nem mensagem que chega com a pessoa lendo mais acima)
  return e;
}

// ---------- Reações (emoji cifrado com a chave da conversa) ----------
// ---------- Responder (citação) ----------
// citação de uma mensagem desta tela: a dois aponta para o id da linha; em grupo, para o identificador da mensagem (cada pessoa tem uma linha diferente)
const refCitacao = (id) => { const e = msgs.get(id); if (!e?.content) return null; return active?.grupo || ehMid(e.content.mid) ? citacaoGrupo(e.content.mid, e.m.sender_id, e.content) : citacao(id, e.m.sender_id, e.content); }; // (mensagem antiga a dois: pelo id da linha; com mid: pelo mid)
const citavel = (id) => !!refCitacao(id);
function mostrarResposta() {
  $("replybar").hidden = !replyTo;
  if (!replyTo) return;
  const alvo = idDaRef(replyTo), original = alvo != null ? msgs.get(alvo) : undefined, v = exibir(replyTo, original, { me: me.id, peer: active?.grupo ? replyTo.from : active?.id });
  const quem = v.autor === "mine" ? "você" : v.autor === "theirs" ? "@" + (active?.grupo ? nomeDe(original?.m.sender_id ?? replyTo.from) : active.username) : "mensagem";
  $("reply-who").textContent = "Respondendo a " + quem; $("reply-text").textContent = v.rotulo;
}
function responder(id) {
  if (!msgs.get(id) || !active) return;
  const c = refCitacao(id); if (!c) return;
  replyTo = c; mostrarResposta(); focoSeMouse();
}
function cancelarResposta() { replyTo = null; mostrarResposta(); }
$("reply-x").onclick = () => { cancelarResposta(); focoSeMouse(); };
$("text").addEventListener("keydown", (e) => { if (e.key === "Escape" && replyTo) { e.preventDefault(); cancelarResposta(); } });
function irPara(id) { // vai até a mensagem original e a destaca por um instante
  const e = msgs.get(id);
  if (!e) return note("A mensagem original não está mais nesta tela (é de muito tempo atrás).");
  e.wrap.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  e.wrap.classList.add("flash"); setTimeout(() => e.wrap.classList.remove("flash"), 1500);
}

// Menu da mensagem (reagir, responder, copiar, apagar): abre ao SEGURAR a mensagem (celular) ou com o botão direito (computador).
let aberturaPorToque = 0; // quando o menu foi aberto por segurar com o dedo (o navegador pode mandar um 'botão direito' logo em seguida: ignoramos)
// Menu da mensagem: aparece SOBREPOSTO (fora da lista), então as mensagens não mudam de lugar. As reações ficam acima do balão e as ações abaixo.
let aberturaMenu = 0;
function fecharPicker() { document.querySelectorAll(".picker").forEach((p) => p.remove()); }
function abrirPicker(wrap, id) {
  fecharPicker();
  const bubble = wrap.querySelector(".bubble"); if (!bubble) return;
  const p = el("div", "picker"), fundo = el("div", "p-fundo"), foco = el("div", "p-foco"), linha = el("div", "emojis"), acoes = el("div", "acoes");
  const e = msgs.get(id), apagada = e?.content?.type === "deleted";
  p.setAttribute("role", "group"); p.setAttribute("aria-label", apagada ? "Apagar" : "Reagir, responder, copiar ou apagar");
  for (const em of apagada ? [] : EMOJIS) {
    const b = el("button", null, em); b.type = "button"; b.setAttribute("aria-label", "Reagir com " + em);
    b.onclick = () => { fecharPicker(); react(id, em); }; linha.append(b);
  }
  if (citavel(id)) { const r = el("button", "responder", "Responder"); r.type = "button"; r.onclick = () => { fecharPicker(); responder(id); }; acoes.append(r); }
  const texto = e?.content?.type === "text" ? e.content.text : e?.content?.type === "media" ? e.content.caption : "";
  if (texto && navigator.clipboard?.writeText) { const c = el("button", "copiar", "Copiar"); c.type = "button"; c.onclick = () => { fecharPicker(); navigator.clipboard.writeText(String(texto)).catch(() => {}); }; acoes.append(c); }
  if (e && e.mine && active?.grupo && !apagada && ["text", "media"].includes(e.content?.type) && ehMid(e.content.mid) && !lojas.get(active.id)?.destaques.has(e.content.mid) && lojaRegras.get(active.id)?.loja_destaque?.on !== false) {
    const d = el("button", "destacar", "Destacar…"); d.type = "button"; const g = active, mid = e.content.mid; d.onclick = () => { fecharPicker(); abrirCompra(g, "destaque", { detalhe: mid }).catch(() => {}); }; acoes.append(d);
  }
  const ap = el("button", "apagar", "Apagar…"); ap.type = "button"; ap.onclick = () => { fecharPicker(); perguntarApagar(id); }; acoes.append(ap);
  fundo.onclick = (ev) => { if (ev.pointerType === "mouse" || Date.now() - aberturaMenu > 700) fecharPicker(); }; // (o dedo que acabou de segurar a mensagem não fecha o menu ao levantar)
  p.append(fundo, foco); if (!apagada) p.append(linha); p.append(acoes);
  p.style.visibility = "hidden"; document.body.append(p); aberturaMenu = Date.now();
  // posição: foco = o próprio balão (fica no lugar, o resto escurece); reações acima, ações abaixo; sempre dentro da tela
  const posiciona = () => {
    if (!bubble.isConnected) return fecharPicker();
    const r = bubble.getBoundingClientRect(), vw = innerWidth, vh = innerHeight, M = 8, mine = wrap.classList.contains("mine");
    const topoLista = $("messages").getBoundingClientRect().top + 4;
    Object.assign(foco.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    const x = (w) => Math.min(Math.max(M, mine ? r.right - w : r.left), Math.max(M, vw - w - M));
    const eh = apagada ? 0 : linha.offsetHeight, ah = acoes.offsetHeight;
    let yEmoji = r.top - eh - M, yAcoes = r.bottom + M;
    if (!apagada && yEmoji < topoLista) { yEmoji = r.bottom + M; yAcoes = yEmoji + eh + M; } // sem espaço em cima: reações e ações ficam as duas abaixo
    yAcoes = Math.min(yAcoes, vh - ah - M);
    if (!apagada) Object.assign(linha.style, { left: x(linha.offsetWidth) + "px", top: Math.max(M, Math.min(yEmoji, vh - eh - M)) + "px" });
    Object.assign(acoes.style, { left: x(acoes.offsetWidth) + "px", top: Math.max(M, yAcoes) + "px" });
  };
  p._posiciona = posiciona; posiciona();
  p.style.visibility = ""; p.querySelector("button")?.focus({ preventScroll: true });
}
document.addEventListener("click", (ev) => {
  if (ev.target.closest(".picker, .msg-opcoes")) return;
  if (ev.pointerType && ev.pointerType !== "mouse" && Date.now() - aberturaMenu < 700) return; // o dedo que acabou de segurar a mensagem não fecha o menu ao levantar
  fecharPicker();
});
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") fecharPicker(); });
const reposiciona = () => requestAnimationFrame(() => document.querySelector(".picker")?._posiciona?.()); // a lista rolou (ou a janela mudou): o menu acompanha o balão
addEventListener("resize", reposiciona);
$("messages").addEventListener("scroll", reposiciona, { passive: true });
// Gestos na mensagem: segurar = menu; arrastar para a direita = responder
const LIM_RESPONDER = 60, SEGURAR_MS = 420;
function gestosMensagem(wrap, line, bubble, id) {
  bubble.tabIndex = 0;
  const ico = el("span", "resp-ico"); ico.setAttribute("aria-hidden", "true");
  { const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round" })) svg.setAttribute(k, v);
    for (const d of ["M9 14L4 9l5-5", "M4 9h10a6 6 0 0 1 6 6v3"]) { const pa = document.createElementNS(ns, "path"); pa.setAttribute("d", d); svg.append(pa); } ico.append(svg); }
  line.prepend(ico);
  let st = null, suprime = false;
  const fim = () => { if (!st) return; clearTimeout(st.timer); removeEventListener("pointermove", mover); removeEventListener("pointerup", soltar); removeEventListener("pointercancel", soltar); line.classList.remove("arrastando"); line.style.removeProperty("--x"); line.style.removeProperty("--s"); st = null; };
  function mover(e) {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x0, dy = e.clientY - st.y0;
    if (!st.arrasta) {
      if (Math.hypot(dx, dy) > 10) clearTimeout(st.timer); // mexeu: não é mais "segurar"
      if (dx > 10 && dx > Math.abs(dy) * 1.5 && !st.longo) { st.arrasta = true; line.classList.add("arrastando"); }
      else return;
    }
    const x = Math.min(dx, 90); line.style.setProperty("--x", Math.max(0, x) + "px"); line.style.setProperty("--s", String(Math.min(1, Math.max(0, x) / LIM_RESPONDER)));
    const passou = x >= LIM_RESPONDER; if (passou !== st.passou) { st.passou = passou; line.classList.toggle("pronto", passou); if (passou) vibra(15); }
  }
  function soltar(e) {
    if (!st || e.pointerId !== st.id) return;
    const responderAgora = st.arrasta && st.passou && e.type !== "pointercancel", longo = st.longo; fim();
    if (longo) suprime = true;
    line.classList.remove("pronto");
    if (responderAgora && citavel(id)) responder(id);
  }
  bubble.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || !e.isPrimary || st) return; // com o mouse: botão direito abre o menu
    st = { id: e.pointerId, x0: e.clientX, y0: e.clientY, arrasta: false, longo: false, passou: false, timer: 0 };
    st.timer = setTimeout(() => { if (!st || st.arrasta) return; st.longo = true; vibra(15); aberturaPorToque = Date.now(); abrirPicker(wrap, id); }, SEGURAR_MS);
    addEventListener("pointermove", mover); addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
  });
  bubble.addEventListener("click", (e) => { if (suprime) { suprime = false; e.stopPropagation(); e.preventDefault(); } }, true); // o dedo levantado depois de segurar não "clica" na mensagem
  bubble.addEventListener("contextmenu", (e) => { e.preventDefault(); if (Date.now() - aberturaPorToque < 900) return; abrirPicker(wrap, id); });
  bubble.addEventListener("keydown", (e) => { if (e.target === bubble && (e.key === "Enter" || e.key === "ContextMenu" || (e.shiftKey && e.key === "F10"))) { e.preventDefault(); abrirPicker(wrap, id); } });
}

function renderRx(id) {
  const e = msgs.get(id); if (!e) return;
  e.rx.replaceChildren(); if (e.content?.type === "deleted") return;
  if (active?.grupo) { // em grupo: um botão por emoji, com a contagem de quem reagiu
    const porEmoji = new Map(); for (const [uid, emoji] of reactions.get(id) || []) porEmoji.set(emoji, [...(porEmoji.get(emoji) || []), uid]);
    for (const [emoji, quem] of porEmoji) {
      const meu = quem.includes(me.id), c = el("button", "chip" + (meu ? " mine" : ""), quem.length > 1 ? `${emoji} ${quem.length}` : emoji); c.type = "button";
      const nomes = quem.map((u) => (u === me.id ? "você" : "@" + nomeDe(u))).join(", "); c.title = nomes;
      c.setAttribute("aria-label", `${emoji}: ${nomes}. Toque para ${meu ? "remover a sua" : "reagir igual"}`);
      c.onclick = () => react(id, emoji); e.rx.append(c);
    }
    return;
  }
  for (const [uid, emoji] of reactions.get(id) || []) {
    const mineChip = uid === me.id, c = el("button", "chip" + (mineChip ? " mine" : ""), emoji); c.type = "button";
    c.setAttribute("aria-label", mineChip ? `Sua reação ${emoji}. Toque para remover` : `Reação de @${active.username}: ${emoji}`);
    c.onclick = () => react(id, emoji); // tocar na sua remove; tocar na do amigo repete a mesma
    e.rx.append(c);
  }
}
async function react(id, emoji) {
  const peer = active, mid = msgs.get(id)?.content?.mid, alvo = peer.grupo || ehMid(mid) ? mid : id; if (peer.grupo && !ehMid(alvo)) return;
  const map = reactions.get(id) || new Map(); reactions.set(id, map);
  const prev = map.get(me.id), remove = emoji === prev;
  remove ? map.delete(me.id) : map.set(me.id, emoji); renderRx(id); // atualiza na hora
  try { await enviar(peer, { type: "reaction", to: alvo, emoji: remove ? "" : emoji }); }
  catch (e) { prev ? map.set(me.id, prev) : map.delete(me.id); renderRx(id); note(sendError(e, peer)); }
}
function applyReaction(c, m) { // reação nova = mensagem cifrada (com sigilo futuro) com conteúdo "reaction"
  const id = ehMid(c.to) ? midParaId.get(c.to) : Number(c.to); if (!Number.isFinite(id)) return; // (em grupo, e nas mensagens a dois por aparelho, a reação aponta para o identificador da mensagem)
  const map = reactions.get(id) || new Map(); reactions.set(id, map);
  const em = typeof c.emoji === "string" ? c.emoji.slice(0, 16) : "";
  em ? map.set(m.sender_id, em) : map.delete(m.sender_id); renderRx(id);
}
// ---------- Apagar mensagens ----------
// Para todos: vai uma mensagem cifrada {type:"delete"} para o amigo e, nos dois aparelhos, o texto guardado é trocado por "Mensagem apagada".
// Só para mim: o aparelho guarda que aquela mensagem ficou escondida. O aviso "Mensagem apagada" também pode ser apagado, só para mim.
function trocaPorApagada(id) {
  for (const q of document.querySelectorAll(`.quote[data-re="${Number(id)}"]`)) { const t = q.querySelector(".q-text"), sr = q.closest(".bubble")?.querySelector(".sr"); if (sr && t?.textContent) sr.textContent = sr.textContent.replace(t.textContent, "Mensagem apagada"); if (t) t.textContent = "Mensagem apagada"; q.setAttribute("aria-label", "Mensagem citada apagada"); } // (o texto para leitor de tela também não guarda o que foi apagado) // citações já na tela não guardam o texto antigo
  const e = msgs.get(id); if (!e) return; reactions.delete(id);
  const novo = { type: "deleted" }; if (e.content?.mid) novo.mid = e.content.mid; // (em grupo o identificador fica: respostas antigas continuam achando a mensagem)
  addMessage(e.m, novo, { em: e.wrap });
}
// Em grupo: acha a mensagem pelo identificador (na tela ou no que está guardado) e só aceita o pedido de quem a escreveu.
// conv: a conversa onde a mensagem está guardada (o grupo, ou a pessoa da conversa a dois)
async function aplicarApagarGrupo(c, m, conv = c.g) {
  if (!ehMid(c.to) || !conv) return;
  const aberto = active?.id === conv;
  let id = aberto ? midParaId.get(c.to) : undefined, cur = id != null ? await getHistory(me.id, conv, id) : null;
  if (cur && cur.content?.mid !== c.to) cur = null;
  if (!cur) { const r = await acharNoHistorico(me.id, conv, (e) => e.content?.mid === c.to); if (!r) return; id = r.id; cur = r.entry; }
  if (cur.content?.type === "hidden") return; // já apaguei só para mim
  if (cur.content?.type === "deleted") { if (aberto && msgs.get(id)?.content?.type !== "deleted") trocaPorApagada(id); return; }
  const autor = cur.mine ? me.id : (cur.from || (ehGrupoIdLocal(conv) ? null : conv)); // (conversa a dois: quem não sou eu é a própria pessoa)
  if (!autor || autor !== m.sender_id) return; // só quem escreveu a mensagem pode apagá-la para todos
  await commit(me.id, conv, { entryId: id, entry: { content: { type: "deleted", by: autor, mid: c.to }, at: cur.at || m.created_at, mine: autor === me.id, from: autor } });
  if (aberto) trocaPorApagada(id);
}
const ehGrupoIdLocal = (id) => grupos.has(id);
async function aplicarApagar(c, m, conv = null) {
  if (c.g) return aplicarApagarGrupo(c, m, c.g);
  if (ehMid(c.to)) return aplicarApagarGrupo(c, m, conv || (m.sender_id === me.id ? m.recipient_id : m.sender_id)); // conversa a dois no formato por aparelho
  const id = Number(c.to); if (!Number.isSafeInteger(id) || id <= 0) return;
  const peerId = m.sender_id === me.id ? m.recipient_id : m.sender_id, cur = await getHistory(me.id, peerId, id);
  if (cur?.content?.type === "deleted") { if (msgs.get(id)?.content?.type !== "deleted") trocaPorApagada(id); return; }
  let autor = msgs.get(id)?.m.sender_id;
  if (!autor) { const { data } = await sb.from("messages").select("sender_id").eq("id", id).maybeSingle(); autor = data?.sender_id; }
  if (!autor || autor !== m.sender_id) return; // só quem escreveu a mensagem pode apagá-la para todos
  await commit(me.id, peerId, { entryId: id, entry: { content: { type: "deleted", by: autor }, at: cur?.at || m.created_at, mine: autor === me.id } });
  trocaPorApagada(id);
}
async function apagarParaMim(id) {
  const e = msgs.get(id), peer = active; if (!e || !peer) return;
  await commit(me.id, peer.id, { entryId: id, entry: { content: { type: "hidden" }, at: e.m.created_at, mine: e.mine } });
  { const c = e.content; if (c?.type === "media" && c.kind !== "sticker" && typeof c.path === "string") delBlob(me.id, c.path).catch(() => {}); } // some também a cópia guardada
  const antes = e.wrap.previousElementSibling; e.wrap.remove(); if (antes) reavaliarAvatar(antes); msgs.delete(id); reactions.delete(id);
  if (!msgs.size && !$("msgs-empty")) { const p = el("p", "empty", "Nenhuma mensagem aqui."); p.id = "msgs-empty"; $("messages").append(p); }
}
async function apagarParaTodos(id) {
  const e = msgs.get(id), peer = active; if (!e || !peer || !e.mine || e.content?.type === "deleted") return;
  const alvo = peer.grupo || ehMid(e.content?.mid) ? e.content?.mid : id; if (peer.grupo && !ehMid(alvo)) return;
  try { await enviar(peer, { type: "delete", to: alvo }); } catch (err) { return note(sendError(err, peer)); }
  const c = e.content; // o arquivo cifrado de foto/vídeo/áudio sai do servidor (figurinha não: o mesmo arquivo é reaproveitado em outras mensagens)
  if (c?.type === "media" && c.kind !== "sticker" && typeof c.path === "string") { await sb.storage.from("media").remove([c.path]).catch(() => {}); delBlob(me.id, c.path).catch(() => {}); const u = mediaCache.get(c.path); if (u) { URL.revokeObjectURL(u); mediaCache.delete(c.path); } if (c.kind === "musica" && typeof c.capa?.path === "string") { await sb.storage.from("media").remove([c.capa.path]).catch(() => {}); delBlob(me.id, c.capa.path).catch(() => {}); const u2 = mediaCache.get(c.capa.path); if (u2) { URL.revokeObjectURL(u2); mediaCache.delete(c.capa.path); } } }
  await commit(me.id, peer.id, { entryId: id, entry: peer.grupo || ehMid(alvo) ? { content: { type: "deleted", by: me.id, mid: alvo }, at: e.m.created_at, mine: true, from: me.id } : { content: { type: "deleted", by: me.id }, at: e.m.created_at, mine: true } });
  trocaPorApagada(id);
}
async function perguntarApagar(id) {
  const e = msgs.get(id); if (!e || !active) return;
  const aviso = e.content?.type === "deleted", todos = e.mine && !aviso, emGrupo = !!active.grupo, nome = emGrupo ? "todo o grupo" : "@" + active.username;
  const r = await choose("Apagar mensagem?",
    aviso ? "O aviso some só da sua tela." : todos ? `Para todos: some também para ${nome}, e fica o aviso "Mensagem apagada". Só para mim: some só desta tela e ${emGrupo ? "o grupo" : nome} continua vendo.` : emGrupo ? "Some só da sua tela. O grupo não é avisado e continua com a mensagem." : `Some só da sua tela. ${nome} não é avisado e continua com a mensagem.`,
    [...(todos ? [{ label: "Apagar para todos", value: "todos", cls: "primary" }] : []), { label: "Apagar só para mim", value: "mim", cls: todos ? "ghost" : "primary" }, { label: "Cancelar", value: "nao", cls: "ghost" }]);
  if (r === "todos") await apagarParaTodos(id); else if (r === "mim") await apagarParaMim(id);
}
async function loadLegacyReactions(rows, peer) { // reações antigas (tabela, chave fixa) de mensagens antigas
  const ids = rows.filter((m) => m.v !== 2).map((m) => m.id);
  if (!ids.length) return;
  const { data } = await sb.from("reactions").select("*").in("message_id", ids);
  for (const r of data || []) {
    try {
      const em = await decrypt(myKeys.privateKey, peer.public_key, r);
      const map = reactions.get(r.message_id) || new Map(); reactions.set(r.message_id, map);
      if (em) map.set(r.user_id, em);
    } catch {}
  }
}

// ---------- Visto ----------
async function markRead() {
  if (!active || document.visibilityState !== "visible") return;
  const ids = [...msgs.values()].filter((e) => !e.mine && !e.m.read_at).map((e) => e.m.id);
  if (!ids.length) return;
  const at = new Date().toISOString();
  ids.forEach((id) => (msgs.get(id).m.read_at = at));
  await sb.rpc("marcar_lidas", { p_ids: ids.slice(0, 300) }); // o servidor marca também as cópias que chegaram aos meus outros aparelhos
}
// "vista" de uma mensagem minha (uma linha por aparelho de quem recebeu: vale a primeira leitura de qualquer um). Cópias para mim mesmo não entram.
function marcarVistaDoEnvio(row) {
  if (!row.read_at && !Number.isFinite(row.ouvido_ate)) return;
  let e = msgs.get(linhaParaMsg.get(row.id) ?? row.id);
  if (!e) { const t = Date.parse(row.created_at); for (const x of msgs.values()) if (x.mine && Date.parse(x.m.created_at) === t) { e = x; break; } } // (mensagem que veio de outro aparelho meu: acha pelo instante do envio)
  if (e && e.mine) aplicaRecibo(e, row);
}
// Rede de segurança das "vistas": se o aviso em tempo real de que o outro leu se perdeu, a conversa aberta confere no servidor o que ainda está sem "vista" (só consulta se há mensagem minha na tela sem ela)
async function conferirVistas() {
  const peer = active; if (!peer || carregandoConversa) return;
  if (peer.grupo) return conferirVistasDoGrupo(peer);
  if (![...msgs.values()].some((e) => e.mine && (!e.m.read_at || (ehAudio(e) && !e.m.ouvido_tudo)))) return;
  const { data, error } = await sb.from("messages").select("id,created_at,read_at,ouvido_ate,ouvido_tudo,ouvido_em").eq("sender_id", me.id).eq("recipient_id", peer.id).not("read_at", "is", null).order("id", { ascending: false }).limit(100);
  if (error || active !== peer) return;
  for (const r of data || []) marcarVistaDoEnvio(r);
}
// Li esta conversa em outro aparelho meu: some a bolinha de não lida daqui
function lidaEmOutroAparelho(row) {
  if (!row?.read_at || row.sender_id === me.id) return;
  const conv = row.grupo_id || row.sender_id, l = naoLidas.get(conv);
  if (l?.includes(row.id)) { const resto = l.filter((x) => x !== row.id); resto.length ? naoLidas.set(conv, resto) : naoLidas.delete(conv); salvaNL(); renderContacts(); }
  const e = msgs.get(row.id); if (e && !e.m.read_at) e.m.read_at = row.read_at;
}

// ---------- Sigilo futuro (mensagens v2: Double Ratchet) ----------
const lockChave = (chave) => `lacre:${me.id}:${chave}`; // uma trava por sessão (pessoa + aparelho)
const lockName = (peer) => lockChave(peer.id);
const chaveDaLinha = (m, peer) => (m.para_aparelho && ehRef(m.de_aparelho) ? chaveSessao(peer.id, m.de_aparelho) : peer.id); // cópia por aparelho: a sessão é com o aparelho que enviou; formato antigo: com a pessoa
const SPK_ROTATE = 7 * 864e5, SPK_KEEP = 14 * 864e5;
const gone = (t) => ({ type: "unreadable", text: t });

// Chave de médio prazo: publicamos a parte pública; a privada fica só aqui e é apagada depois de 14 dias.
async function ensureSpk() {
  try {
    await aparelhoPronto; const ap = meuAparelhoId; // (sem aparelho registrado, a chave sai sem marca, como antes)
    const now = Date.now(), list = await getSpks(me.id);
    const newest = list.reduce((a, k) => (k.created > (a?.created ?? 0) ? k : a), null);
    if (!newest || now - newest.created > SPK_ROTATE || (ap && newest.ap !== ap)) { // (a chave sem a marca deste aparelho é trocada uma vez)
      const k = await genDH(), id = randomHex(16);
      await addSpk(me.id, { id, priv: k.priv, created: now, ...(ap ? { ap } : {}) });
      const { error } = await sb.from("prekeys").insert({ id, public_key: { kty: "EC", crv: "P-256", x: k.pub.x, y: k.pub.y }, ...(ap ? { aparelho: ap } : {}) });
      if (error) await removeSpk(me.id, id);
    }
    await pruneSpks(me.id, now - SPK_KEEP);
    await sb.from("prekeys").delete().eq("user_id", me.id).lt("created_at", new Date(now - SPK_KEEP).toISOString());
  } catch {}
}
async function pinStatus(peer) {
  const k = `pin:${me.id}:${peer.id}`, fp = await fingerprint(peer.public_key);
  let saved = null; try { saved = localStorage.getItem(k); } catch {}
  if (!saved) { try { localStorage.setItem(k, fp); } catch {} return "ok"; }
  return saved === fp ? "ok" : "changed";
}
function parseContent(s) {
  const o = JSON.parse(s);
  if (o && typeof o === "object" && ["text", "media", "reaction", "hello", "delete"].includes(o.type)) { if (o.re !== undefined) o.re = limpaCitacao(o.re); return o; }
  throw new Error("conteudo invalido");
}
async function decryptV2(m, peer) {
  const h = m.header; if (!validHeader(h)) throw new Error("cabecalho invalido");
  const chave = chaveDaLinha(m, peer);
  let st = await getSession(me.id, chave, h.sid);
  if (!st) {
    const spk = h.init && (await getSpks(me.id)).find((k) => k.id === h.init.spk);
    if (!spk) throw Object.assign(new Error("sem sessao"), { code: "NO_SESSION" });
    st = await accept(ikJwk, peer.public_key, spk, h);
  }
  const { state, plaintext } = await ratchetDecrypt(st, m.sender_id, m.recipient_id, h, m.ciphertext);
  const content = parseContent(toText(plaintext));
  // o grupo marcado na linha do servidor tem de ser o mesmo que está DENTRO da mensagem cifrada (o servidor não consegue mudar uma mensagem de lugar)
  if (!conteudoBate(content, m.grupo_id, { aDois: !!m.para_aparelho })) throw new Error("grupo nao confere");
  // sessão nova + mensagem lida na mesma transação: a chave já foi gasta, então não pode haver perda
  await commit(me.id, chave, { session: state, active: h.sid, entryId: m.id, entry: m.grupo_id ? { content, at: m.created_at, from: m.sender_id } : { content, at: m.created_at }, hist: m.grupo_id || peer.id });
  return content;
}
const histDe = (m, peer) => m.grupo_id || peer.id; // onde a mensagem fica guardada: na conversa com a pessoa, ou no grupo
async function readV2(m, peer) {
  const cached = (await getHistory(me.id, histDe(m, peer), m.id)) ?? (m.grupo_id ? await getHistory(me.id, peer.id, m.id) : null); // (2ª busca: uma versão antiga do app, sem grupos, guardou na conversa a dois)
  if (cached) return cached.content;
  if (m.sender_id === me.id) {
    if (m.avisar === false) return { type: "hello" }; // aviso automático (refazer sessão, apagar…) enviado por outro aparelho seu: nunca é uma mensagem de verdade, então some em vez de virar um balão de erro
    return gone("Enviada por você de outro navegador ou aparelho (como o computador). Para ver aqui: exporte o histórico de lá e importe aqui, em Segurança da conta.");
  }
  if ((await pinStatus(peer)) === "changed") return gone("A chave desta pessoa mudou. Abra o código de segurança e confira com ela antes de continuar.");
  return withLock(lockChave(chaveDaLinha(m, peer)), async () => {
    const again = await getHistory(me.id, histDe(m, peer), m.id); if (again) return again.content;
    try { return await decryptV2(m, peer); }
    catch (e) {
      // (cópia no formato antigo, com mais de um aparelho meu: só um deles tem a sessão; nos outros a linha some em silêncio, sem balão de erro nem pedido de refazer)
      if (e.code === "NO_SESSION" && !m.para_aparelho && maisDeUmAparelho()) return { type: "hello" };
      if (e.code === "NO_SESSION") { sayHello(peer); return gone("Esta mensagem é de uma sessão que este aparelho não tem (por exemplo, você entrou neste aparelho depois). Pedi para refazer: as próximas chegam normais."); }
      return gone("Mensagem protegida que este aparelho não conseguiu decifrar.");
    }
  });
}
async function readRow(m, peer) {
  try {
    const ov = await getHistory(me.id, histDe(m, peer), m.id); // mensagem apagada (para todos ou só para mim): vale o que está guardado aqui, mesmo nas antigas
    if (ov?.content?.type === "deleted" || ov?.content?.type === "hidden") return ov.content;
    return m.v === 2 ? await readV2(m, peer) : unpack(await decrypt(myKeys.privateKey, peer.public_key, m)); }
  catch { return gone("Não foi possível decifrar esta mensagem."); }
}
function sayHello(peer) { // refaz a sessão sozinho quando este aparelho não consegue ler o que o amigo mandou
  const k = `hello:${me.id}:${peer.id}`; let t = 0; try { t = +localStorage.getItem(k) || 0; } catch {}
  if (Date.now() - t < 10 * 60e3) return;
  try { localStorage.setItem(k, String(Date.now())); } catch {}
  sendContent(peer, { type: "hello" }).catch(() => {});
}
async function newSession(peer) {
  const { data, error } = await sb.rpc("get_prekey", { p_user: peer.id });
  const pk = data?.[0];
  if (error || !pk?.public_key?.x || !pk?.public_key?.y) throw Object.assign(new Error("sem prekey"), { code: "NO_PREKEY" });
  return initiate(ikJwk, peer.public_key, { id: pk.id, x: pk.public_key.x, y: pk.public_key.y });
}
// Sessão para enviar a uma pessoa (ref = null: formato antigo) ou a UM aparelho dela (ref + a chave de recepção que o servidor deu).
async function sendSession(peer, ref = null, prekey = null) {
  const chave = chaveSessao(peer.id, ref), act = await getActive(me.id, chave);
  if (act) { const st = await getSession(me.id, chave, act); if (st && canSend(st)) return st; }
  for (const st of await listSessions(me.id, chave)) if (canSend(st)) return st;
  if (prekey) return initiate(ikJwk, peer.public_key, { id: prekey.id, x: prekey.public_key.x, y: prekey.public_key.y });
  return newSession(peer);
}
// Formato antigo: UMA cópia para a pessoa (quem tiver a chave de recepção mais recente lê).
async function sendContentAntigo(peer, content) {
  return withLock(lockName(peer), async () => {
    const r = await ratchetEncrypt(await sendSession(peer), me.id, peer.id, toBytes(JSON.stringify(content)));
    await commit(me.id, peer.id, { session: r.state, active: r.state.sid }); // grava ANTES de enviar: uma chave nunca é usada duas vezes
    const { data, error } = await sb.from("messages").insert({ recipient_id: peer.id, ciphertext: r.ciphertext, iv: r.iv, v: 2, header: r.header, avisar: !["hello", "delete"].includes(content.type) }).select().single();
    if (error) throw error;
    await commit(me.id, peer.id, { entryId: data.id, entry: { content, at: data.created_at, mine: true } });
    return data;
  });
}
// Aparelhos aprovados (com chave de recepção) de uma pessoa: guardados por 60 s; forcar = ignora o que está guardado
async function aparelhosDe(pessoaId, forcar = false) {
  const c = cacheAparelhos.get(pessoaId);
  if (!forcar && c && Date.now() - c.t < 60000) return c.lista;
  const { data, error } = await sb.rpc("get_prekeys_aparelhos", { p_user: pessoaId });
  if (error) { if (limitado(error) && c) return c.lista; throw error; }
  const lista = limpaPrekeys(data); cacheAparelhos.set(pessoaId, { t: Date.now(), lista }); return lista;
}
// Grupo: os aparelhos de todos os participantes (e os meus) numa chamada só, guardados por 60 s como os de cada pessoa. Quem não tem aparelho fica com a lista vazia (formato antigo).
const cacheGrupoAparelhos = new Map(); // id do grupo -> quando foi buscado
async function aquecerAparelhosDoGrupo(grupoId, pessoas, forcar = false) {
  if (!forcar && Date.now() - (cacheGrupoAparelhos.get(grupoId) || 0) < 60000 && pessoas.every((p) => cacheAparelhos.has(p.id))) return;
  const { data, error } = await sb.rpc("get_prekeys_grupo", { p_grupo: grupoId }); if (error) { if (limitado(error)) return; throw error; } // (limite de uso: segue com o que já está guardado)
  const porPessoa = new Map([[me.id, []], ...pessoas.map((p) => [p.id, []])]);
  for (const r of Array.isArray(data) ? data : []) porPessoa.get(r?.user_id)?.push(r);
  const t = Date.now(); for (const [id, linhas] of porPessoa) cacheAparelhos.set(id, { t, lista: limpaPrekeys(linhas) });
  cacheGrupoAparelhos.set(grupoId, t);
}
async function alvosDoEnvio(peer, forcar = false) {
  const meu = meuRef(); if (!meu) return alvosDeEnvio({ deles: [], meus: [], meuRef: null });
  const [deles, meus] = await Promise.all([aparelhosDe(peer.id, forcar), aparelhosDe(me.id, forcar)]);
  return alvosDeEnvio({ deles, meus, meuRef: meu });
}
// Formato novo: a MESMA mensagem, cifrada à parte para cada aparelho aprovado de quem recebe e para cada OUTRO aparelho meu (cada um pela sua sessão),
// gravada num pedido só (uma mensagem a dois: no máximo 5 + 4 linhas). A cópia para mim leva "para" (de qual conversa é) dentro do conteúdo cifrado.
async function enviarPorAparelho(peer, content, alvos) {
  const meuPeer = { id: me.id, public_key: me.public_key }, proprias = content.type !== "hello"; // (refazer sessão só interessa a quem recebe)
  const trabalhos = [...alvos.amigo.map((a) => ({ pessoa: peer, a, texto: JSON.stringify(content), copia: false })), ...(proprias ? alvos.proprios.map((a) => ({ pessoa: meuPeer, a, texto: JSON.stringify({ ...content, para: peer.id }), copia: true })) : [])];
  const linhas = await Promise.all(trabalhos.map((j) => withLock(lockChave(chaveSessao(j.pessoa.id, j.a.ref)), async () => {
    let st; try { st = await sendSession(j.pessoa, j.a.ref, j.a); } catch (e) { throw Object.assign(e, { peer: j.pessoa }); }
    const r = await ratchetEncrypt(st, me.id, j.pessoa.id, toBytes(j.texto));
    await commit(me.id, chaveSessao(j.pessoa.id, j.a.ref), { session: r.state, active: r.state.sid }); // grava ANTES de enviar: uma chave nunca é usada duas vezes
    return { recipient_id: j.pessoa.id, para_aparelho: j.a.ref, ciphertext: r.ciphertext, iv: r.iv, v: 2, header: r.header, avisar: !j.copia && !["hello", "delete"].includes(content.type) };
  })));
  const { data, error } = await sb.from("messages").insert(linhas).select("id,created_at,recipient_id");
  if (error) throw error;
  const dele = data.filter((l) => l.recipient_id === peer.id), id = Math.min(...dele.map((l) => l.id)), at = dele[0].created_at;
  await commit(me.id, peer.id, { entryId: id, entry: { content, at, mine: true } });
  for (const l of dele) linhaParaMsg.set(l.id, id);
  return { id, created_at: at, sender_id: me.id, recipient_id: peer.id, grupo_id: null, read_at: null };
}
const linhaParaMsg = new Map(); // linha do servidor (uma por aparelho de quem recebeu) -> mensagem na tela, para a "vista" chegar na mensagem certa
async function sendContent(peer, content) {
  if ((await pinStatus(peer)) === "changed") throw Object.assign(new Error("chave mudou"), { code: "PIN" });
  let alvos = await alvosDoEnvio(peer);
  if (!alvos.novo) return sendContentAntigo(peer, content); // o destinatário (ou este aparelho) ainda não usa aparelhos: uma cópia só, como antes
  if ((content.type === "text" || content.type === "media") && !ehMid(content.mid)) content.mid = randomHex(16); // identificador da mensagem (cada aparelho recebe uma linha diferente)
  try { return await enviarPorAparelho(peer, content, alvos); }
  catch (e) {
    if (e?.code !== "42501") throw e;
    // o servidor recusou: a lista de aparelhos mudou (alguém foi removido ou permitido). Atualiza e tenta mais uma vez.
    cacheAparelhos.clear(); await conferirDispositivos(true).catch(() => {});
    alvos = await alvosDoEnvio(peer, true);
    if (!alvos.novo) { delete content.mid; return sendContentAntigo(peer, content); }
    return enviarPorAparelho(peer, content, alvos);
  }
}
// Cifra o MESMO conteúdo separadamente para cada pessoa e grava tudo num pedido só: ou chega para todos, ou para ninguém.
// Quem já usa aparelhos recebe uma cópia POR APARELHO aprovado (cada uma pela sua sessão); quem ainda não usa recebe uma cópia só, no formato antigo.
// copias = mandar também para os meus outros aparelhos (mensagens de grupo: o grupo vai na linha e dentro do conteúdo cifrado).
async function enviarVariosJa(pessoas, content, { grupoId = null, avisar = true, citados = null, copias = false } = {}) {
  for (const p of pessoas) if ((await pinStatus(p)) === "changed") throw Object.assign(new Error("chave mudou"), { code: "PIN", peer: p });
  const texto = toBytes(JSON.stringify(content)), meu = meuRef(), porId = new Map(pessoas.map((p) => [p.id, p])), meuPeer = { id: me.id, public_key: me.public_key };
  if (meu && grupoId) await aquecerAparelhosDoGrupo(grupoId, pessoas);
  const comAparelhos = meu ? await Promise.all(pessoas.map(async (p) => ({ id: p.id, aparelhos: await aparelhosDe(p.id).catch(() => []) }))) : pessoas.map((p) => ({ id: p.id, aparelhos: [] })); // (sem a lista: formato antigo)
  const trabalhos = trabalhosDeEnvio({ pessoas: comAparelhos, meus: meu && copias ? await aparelhosDe(me.id).catch(() => []) : [], meuRef: meu, copias });
  const linhas = await Promise.all(trabalhos.map((j) => {
    const p = j.copia ? meuPeer : porId.get(j.pessoaId), ref = j.a?.ref ?? null, chave = chaveSessao(p.id, ref);
    return withLock(ref ? lockChave(chave) : lockName(p), async () => {
      let st; try { st = await sendSession(p, ref, j.a); } catch (e) { throw Object.assign(e, { peer: p }); }
      const r = await ratchetEncrypt(st, me.id, p.id, texto);
      await commit(me.id, chave, { session: r.state, active: r.state.sid }); // grava ANTES de enviar: uma chave nunca é usada duas vezes
      // (para_aparelho e citado vão sempre, mesmo vazios: num pedido em lote todas as linhas precisam ter as mesmas colunas. Só a linha de quem foi citado leva a marca; cópia para mim nunca avisa.)
      return { recipient_id: p.id, para_aparelho: ref, ciphertext: r.ciphertext, iv: r.iv, v: 2, header: r.header, avisar: j.copia ? false : avisar, grupo_id: grupoId, citado: !j.copia && !!citados?.has(p.id) };
    });
  }));
  // mensagem de grupo: UM pedido (ou chega para todos, ou para ninguém; e conta como um envio só). Toques sem grupo (hello) podem ir em levas.
  const out = [];
  for (const leva of grupoId ? [linhas] : emLevas(linhas)) {
    const { data, error } = await sb.from("messages").insert(leva).select("id,created_at,recipient_id");
    if (error) throw error;
    out.push(...data);
  }
  return out;
}
async function enviarVarios(pessoas, content, opts = {}) {
  try { return await enviarVariosJa(pessoas, content, opts); }
  catch (e) {
    if (e?.code !== "42501") throw e;
    cacheAparelhos.clear(); cacheGrupoAparelhos.clear(); // o servidor recusou: a lista de aparelhos de alguém mudou (ou a de participantes do grupo, que quem chamou confere)
    if (opts.grupoId) throw e;
    return enviarVariosJa(pessoas, content, opts);
  }
}
// Mensagem para o grupo: uma cópia cifrada por aparelho de cada pessoa (ou por pessoa, no formato antigo) e para os meus outros aparelhos. Aqui fica guardada UMA vez (sob o id do grupo), com o menor id da leva.
const enviarAoGrupo = (g, content) => withLock(`lacre:g:${me.id}:${g.id}`, () => enviarAoGrupoJa(g, content)); // um envio por vez em cada grupo: as mensagens chegam na ordem em que foram escritas
async function enviarAoGrupoJa(g, content) {
  content.g = g.id; if (content.type === "text" || content.type === "media") content.mid = randomHex(16);
  const outros = () => [...g.membros.values()].filter((p) => p.id !== me.id);
  const texto = content.type === "text" ? content.text : content.type === "media" ? content.caption : "";
  const opts = { grupoId: g.id, copias: true, avisar: content.type !== "delete", citados: new Set(mencionados(String(texto ?? ""), [...g.membros.values()].filter((p) => p.id !== me.id))) };
  let linhas;
  if (!outros().length) throw Object.assign(new Error("grupo vazio"), { code: "SOZINHO" });
  try { linhas = await enviarVarios(outros(), content, opts); }
  catch (e) {
    if (e?.code !== "42501") throw e;
    await atualizarGrupos(true).catch(() => {}); await conferirDispositivos(true).catch(() => {}); // o servidor recusou: a lista de participantes mudou (alguém saiu, ou eu saí) ou a de aparelhos de alguém. Atualiza e tenta mais uma vez.
    if (!grupos.has(g.id)) throw Object.assign(e, { code: "FORA" });
    if (!outros().length) throw Object.assign(new Error("grupo vazio"), { code: "SOZINHO" });
    linhas = await enviarVarios(outros(), content, opts);
  }
  const id = Math.min(...linhas.map((l) => l.id)), at = linhas[0].created_at;
  await commit(me.id, g.id, { entryId: id, entry: { content, at, mine: true, from: me.id } });
  return { id, created_at: at, sender_id: me.id, recipient_id: null, grupo_id: g.id, read_at: null, quem: juntarLeituras(linhas, me.id) }; // (quem = para quem foi; ninguém leu ainda)
}
// Envia para a conversa aberta, seja uma pessoa ou um grupo. Devolve a "linha" para pôr na tela.
async function enviar(conv, content) {
  const row = conv.grupo ? await enviarAoGrupo(conv, content) : await sendContent(conv, content);
  if (content.type === "text" || content.type === "media") { const topo = listaConversas()[0]; tocaAtiv(conv.id, row.created_at); if (listaConversas()[0] !== topo) renderContacts(); } // a conversa sobe para o topo da lista
  return row;
}
const limitado = (e) => e?.code === "PT429" || e?.status === 429 || /limite de/i.test(e?.message || "");
const sendError = (e, conv) => { const quem = "@" + ((e?.peer || conv)?.username ?? "alguém");
  return eSilenciado(e) ? "Você está silenciado neste grupo. Espere acabar para enviar de novo."
  : limitado(e) ? "Você fez muitas coisas em pouco tempo. Espere cerca de um minuto e tente de novo."
  : e?.code === "NO_PREKEY" ? `${quem} ainda não abriu a versão nova do Lacre, então não dá para enviar com sigilo futuro. Peça para essa pessoa recarregar o site.`
  : e?.code === "PIN" ? (conv?.grupo ? `A chave de ${quem} mudou. Abra a conversa com ${quem}, confira o código de segurança e envie de novo.` : `A chave de ${quem} mudou. Abra o código de segurança, confira com ela e reabra a conversa.`)
  : e?.code === "SOZINHO" ? "Não há mais ninguém neste grupo."
  : e?.code === "FORA" ? "Você não participa mais deste grupo."
  : "Não foi possível enviar. Verifique a conexão e tente de novo."; };

function mostrar(m, c, animate) { // põe na tela um conteúdo já decifrado
  if (msgs.has(m.id)) return; // já está na tela (uma mensagem que chegou enquanto a conversa abria não aparece duas vezes)
  if (c.type === "reaction") return applyReaction(c, m);
  if (c.type === "hello" || c.type === "hidden") return;
  if (c.type === "delete") return aplicarApagar(c, m);
  if (c.type === "unreadable") return addMessage(m, c.text, { err: true });
  addMessage(m, c, { animate });
}
async function show(m, peer, animate) {
  if (msgs.has(m.id)) return;
  return mostrar(m, await readRow(m, peer), animate);
}
async function checkPin(peer) {
  const k = `pin:${me.id}:${peer.id}`, fp = await fingerprint(peer.public_key);
  let saved = null; try { saved = localStorage.getItem(k); } catch {}
  if (!saved) { try { localStorage.setItem(k, fp); } catch {} return true; }
  if (saved === fp) return true;
  const r = await choose(`A chave de @${peer.username} mudou`,
    "Isso pode ser só uma conta refeita, mas também pode ser alguém tentando se passar por essa pessoa. Confirme com ela por outro meio (veja o código de segurança) antes de continuar.",
    [{ label: "Não abrir esta conversa", value: "no", cls: "primary" }, { label: "Confio na nova chave", value: "yes", cls: "ghost" }]);
  if (r !== "yes") return false;
  try { localStorage.setItem(k, fp); } catch {}
  return true;
}
$("safety-btn").onclick = async () => {
  if (!active || active.grupo) return;
  $("safety-who").textContent = "@" + active.username;
  $("safety-code").replaceChildren(...(await safetyCode(me.public_key, active.public_key)).map((g) => el("span", null, g)));
  $("safety").showModal();
};
// Pintura imediata: o que este aparelho já guarda da conversa (as últimas 200) aparece na hora, sem esperar o servidor. O servidor confere em seguida e só acrescenta o que faltar
// (o que chegou com o app fechado e ainda não foi decifrado aqui). Devolve { tMax } (a hora da mais nova que foi pintada) ou null se não havia nada guardado.
async function pintarDoAparelho(conv, avisos) {
  const ult = await recentesDoHistorico(me.id, conv.id, 200).catch(() => []);
  const itens = ult.filter(({ entry }) => entry?.content && !["hidden", "hello", "reaction"].includes(entry.content.type) && Number.isFinite(Date.parse(entry.at)))
    .map(({ id, entry }) => ({ t: Date.parse(entry.at), id, entry }));
  // balões de aviso que o aparelho já mostrou antes ("não foi possível decifrar", "enviada de outro aparelho"): não ficam no histórico, então são lembrados à parte para entrarem junto com o resto
  const guardados = new Set(ult.map((u) => u.id));
  for (const x of ((await metaGet(me.id, "ph:" + conv.id).catch(() => null))?.itens || [])) {
    if (!Number.isSafeInteger(x?.id) || guardados.has(x.id) || typeof x.text !== "string" || typeof x.at !== "string" || !Number.isFinite(Date.parse(x.at))) continue;
    if (conv.grupo && !x.mine && typeof x.from !== "string") continue;
    itens.push({ t: Date.parse(x.at), id: x.id, entry: { content: { type: "unreadable", text: x.text.slice(0, 400) }, at: x.at, mine: !!x.mine, from: x.mine ? me.id : (conv.grupo ? x.from : conv.id) } });
  }
  itens.sort((a, b) => a.t - b.t || a.id - b.id);
  if (!itens.length) return null;
  const av = (avisos || []).filter((x) => ult.length < 200 || x.t >= itens[0].t); let tMax = 0, pintou = 0;
  const conhecidos = new Set([...ult.map((u) => u.id), ...itens.map((i) => i.id)]); // tudo o que o aparelho já decifrou (inclusive reações e toques que não viram balão): o servidor não precisa reler
  for (const it of itens) {
    const e = it.entry, minha = !!e.mine || e.from === me.id, quem = conv.grupo ? (minha ? me.id : e.from) : (minha ? me.id : conv.id);
    if (typeof quem !== "string") continue; // (grupo sem o autor guardado: fica para o servidor)
    while (av.length && av[0].t <= it.t) addAviso(textoAviso(av.shift()));
    const m = { id: it.id, sender_id: quem, recipient_id: minha ? (conv.grupo ? null : conv.id) : me.id, grupo_id: conv.grupo ? conv.id : null, created_at: e.at, read_at: null, v: 2 };
    mostrar(m, e.content, false); tMax = Math.max(tMax, it.t); pintou++;
  }
  for (const x of av) addAviso(textoAviso(x));
  // reações guardadas: os chips já aparecem junto com as mensagens (em ordem, a última de cada pessoa vale)
  for (const { id, entry } of ult) {
    if (entry?.content?.type !== "reaction") continue; const minha = !!entry.mine || entry.from === me.id, quem = conv.grupo ? (minha ? me.id : entry.from) : (minha ? me.id : conv.id);
    if (typeof quem === "string" && Number.isFinite(Date.parse(entry.at))) applyReaction(entry.content, { id, sender_id: quem, recipient_id: minha ? null : me.id, grupo_id: conv.grupo ? conv.id : null, created_at: entry.at, v: 2 });
  }
  if (pintou) [...msgs.keys()].forEach(renderRx);
  return pintou ? { tMax, conhecidos } : null;
}
// Lembra os balões de aviso que a conferência do servidor acabou de mostrar (a próxima abertura já os pinta junto com o resto, sem entrarem no meio da lista depois)
async function lembrarAvisosDaTela(conv, itens) {
  const novos = [];
  for (const it of itens) {
    const e = msgs.get(it.id); if (!e || e.content !== null || e.wrap.classList.contains("apagada")) continue; // (balão de aviso = mensagem com erro, sem conteúdo)
    novos.push({ id: it.id, at: e.m.created_at, mine: e.mine, from: e.m.sender_id, text: (e.wrap.querySelector(".vis")?.textContent || "").slice(0, 400) });
  }
  if (!novos.length) return;
  const velho = (await metaGet(me.id, "ph:" + conv.id).catch(() => null))?.itens || [], ids = new Set(novos.map((n) => n.id));
  await metaPut(me.id, "ph:" + conv.id, { itens: [...velho.filter((x) => !ids.has(x?.id)), ...novos].slice(-80) }).catch(() => {});
}
// O que já está na tela só atualiza "vista" (minhas) e "lida" (recebidas) com o que o servidor sabe; devolve se a mensagem já estava na tela
function atualizaNaTela(id, m, lote) {
  const ex = msgs.get(id); if (!ex) return false;
  if (lote?.ids) for (const l of lote.ids) linhaParaMsg.set(l, id); // (só as da conversa a dois têm a lista de linhas; no grupo não há "vista")
  const r = lote || m; if (r && ex.mine) aplicaRecibo(ex, r);
  return true;
}
// Uma mensagem minha sem texto guardado aqui (enviada de outro aparelho, no formato antigo) entra no lugar certo pela hora, sem refazer a lista
function posicionarPelaHora(id) {
  const e = msgs.get(id); if (!e) return; const t = Date.parse(e.m.created_at), todas = [...msgs.values()];
  for (const c of $("messages").children) {
    if (c === e.wrap || !c.classList.contains("msg")) continue;
    const o = todas.find((x) => x.wrap === c); if (!o) continue; const ot = Date.parse(o.m.created_at);
    if (ot > t || (ot === t && o.m.id > id)) { $("messages").insertBefore(e.wrap, c); return; }
  }
}
// Em grupo, depois de pôr uma mensagem no meio da lista: o nome de quem escreve só aparece na 1ª de uma sequência, e a foto só na última
function ajustarAutores(...wraps) {
  if (!active?.grupo) return;
  for (const w of wraps) {
    if (!w?.classList?.contains("msg") || w.classList.contains("mine")) continue;
    const prev = w.previousElementSibling, deve = !(prev?.classList.contains("msg") && prev.dataset.de === w.dataset.de), b = w.querySelector(".bubble"), tem = b?.querySelector(":scope > .autor");
    if (deve && !tem && b) { const x = autorEl(w.dataset.de); x.setAttribute("aria-hidden", "true"); b.prepend(x); } else if (!deve && tem) tem.remove();
    reavaliarAvatar(w);
  }
}
let semPuxar = false; // ligado enquanto uma mensagem ANTIGA entra no meio da lista (a conferência do servidor): ela nunca empurra a rolagem, senão cada uma puxava a tela de volta para o fim
const pertoDoFim = () => { const L = $("messages"); return L.scrollHeight - L.scrollTop - L.clientHeight < 140; };
function revelarNoFim() { const L = $("messages"); L.scrollTop = L.scrollHeight; requestAnimationFrame(() => { L.scrollTop = L.scrollHeight; L.classList.remove("carregando"); filaPintar(true); }); }

async function open(peer) {
  digitandoParar(); if (popConv === peer.id) popFechar(); buscaFechar();
  if (peer.grupo) return abrirGrupo(peer);
  bandeja(false); fecharMencoes();
  if (!(await checkPin(peer))) return;
  active = peer; limparNaoLidas(peer.id); renderContacts(); updateStatus(); pintarSilencio(); desarmarSustosDeFora(); plAoAbrir();
  pintarAvatar($("conv-av"), peer, true); $("conv-av").setAttribute("aria-label", "Ver foto de perfil"); atualizaFotoDe(peer).catch(() => {});
  $("chat").classList.add("in-conv");
  $("conv-title").textContent = "@" + peer.username;
  $("badge").hidden = false; $("conv-empty").hidden = true; $("send-form").hidden = false;
  $("bg-btn").hidden = false; $("safety-btn").hidden = false; $("grupo-btn").hidden = true; $("busca-btn").hidden = false; clearPending(); setBg(bgCache.get(peer.id) ?? null); applyBackground(peer);
  $("messages").replaceChildren(); msgs.clear(); reactions.clear(); midParaId.clear(); cancelarResposta();
  $("messages").classList.add("carregando"); // a lista só aparece pronta, já nas últimas mensagens (sem descer na frente da pessoa)
  carregandoConversa = peer; filaChegando = [];
  let local = null; // o que foi pintado do próprio aparelho antes de o servidor responder
  try {
  local = await pintarDoAparelho(peer, ((await metaGet(me.id, "d:" + peer.id).catch(() => null))?.avisos || []).slice());
  if (active !== peer) return;
  if (local) { revelarNoFim(); focoSeMouse(); } // já aparece (nas últimas mensagens) enquanto o servidor confere; no computador o foco já vai para o campo (no celular o teclado só sobe se a pessoa tocar nele)
  const base = (cols) => sb.from("messages").select(cols).is("grupo_id", null);
  const [antigas, recebidas, minhas, proprias] = await Promise.all([
    base("*").or(`and(sender_id.eq.${me.id},recipient_id.eq.${peer.id}),and(sender_id.eq.${peer.id},recipient_id.eq.${me.id})`).is("para_aparelho", null).order("id", { ascending: false }).limit(200), // formato antigo (as 200 mais NOVAS; depois ficam em ordem de envio)
    base("*").eq("sender_id", peer.id).eq("recipient_id", me.id).not("para_aparelho", "is", null).order("id", { ascending: false }).limit(200), // cópias endereçadas a ESTE aparelho (o servidor só deixa ler as dele)
    base("id,created_at,avisar,para_aparelho,read_at,ouvido_ate,ouvido_tudo,ouvido_em").eq("sender_id", me.id).eq("recipient_id", peer.id).not("para_aparelho", "is", null).order("id", { ascending: false }).limit(1000), // o que EU enviei (uma linha por aparelho de quem recebeu)
    base("id,created_at").eq("sender_id", me.id).eq("recipient_id", me.id).order("id", { ascending: false }).limit(200)]); // o que outro aparelho meu enviou (cópias para mim)
  if (active !== peer) return;
  const linhas = (antigas.data || []).reverse();
  await loadLegacyReactions(linhas, peer);
  const meusLotes = lotesDm(minhas.data, (minhas.data || []).length === 1000), lotePorT = new Map(meusLotes.map((l) => [l.created_at, l]));
  const donas = (await Promise.all((proprias.data || []).map(async (r) => { const ix = await metaGet(me.id, "cp:" + r.id).catch(() => null); return ix?.para === peer.id ? r : null; }))).filter(Boolean);
  const itens = [
    ...linhas.map((m) => ({ t: Date.parse(m.created_at), id: m.id, m })),
    ...(recebidas.data || []).reverse().map((m) => ({ t: Date.parse(m.created_at), id: m.id, m })),
    ...meusLotes.map((l) => ({ t: Date.parse(l.created_at), id: l.id, lote: l })),
    ...donas.map((r) => { const l = lotePorT.get(r.created_at); if (l) for (const id of l.ids) linhaParaMsg.set(id, r.id); return { t: Date.parse(r.created_at), id: r.id, m: { id: r.id, sender_id: me.id, recipient_id: peer.id, grupo_id: null, created_at: r.created_at, read_at: l?.read_at || null, ouvido_ate: l?.ouvido_ate ?? null, ouvido_tudo: !!l?.ouvido_tudo, ouvido_em: l?.ouvido_em || null, v: 2 } }; })].sort((a, b) => a.t - b.t || a.id - b.id);
  { // o que este aparelho guarda mas o servidor não deixa listar (ex.: histórico importado de outro aparelho: as mensagens recebidas eram endereçadas àquele aparelho): entra no lugar certo, dentro do período já listado
    const vistos = new Set(itens.flatMap((it) => (it.lote ? [it.id, ...it.lote.ids] : [it.id]))), minT = itens.length ? Math.min(...itens.map((it) => it.t)) : 0;
    for (const { id, entry } of await ultimosDoHistorico(me.id, peer.id, 600).catch(() => [])) {
      const t = Date.parse(entry?.at); if (vistos.has(id) || !(t >= minT) || !entry?.content || entry.content.type === "hidden") continue;
      itens.push({ t, id, m: { id, sender_id: entry.mine ? me.id : peer.id, recipient_id: entry.mine ? peer.id : me.id, grupo_id: null, created_at: entry.at, read_at: null, v: 2 } });
    }
    itens.sort((a, b) => a.t - b.t || a.id - b.id);
  }
  const faltam = [];
  if (local) { // o servidor só confere: o que já está na tela é atualizado, e só entra o que o aparelho ainda não tinha (nunca se apaga nem se refaz a lista)
    for (const it of itens) { if (atualizaNaTela(it.id, it.m, it.lote)) continue; if (!it.lote && local.conhecidos.has(it.id)) continue; faltam.push(it); }
    const perto = pertoDoFim(), topoAntes = $("messages").scrollTop;
    for (const it of faltam) { const antiga = it.t <= local.tMax; semPuxar = antiga; try { if (it.lote) await mostrarMeuLoteDm(peer, it.lote); else await show(it.m, peer, false); } finally { semPuxar = false; } if (antiga) posicionarPelaHora(it.id); } // (mais antiga que a já pintada: entra no lugar certo pela hora)
    if (perto && faltam.length && Math.abs($("messages").scrollTop - topoAntes) < 4) $("messages").scrollTop = $("messages").scrollHeight; // (só se a pessoa não mexeu na tela nesse meio-tempo)
    lembrarAvisosDaTela(peer, faltam).catch(() => {});
  } else {
    const avisosDm = ((await metaGet(me.id, "d:" + peer.id).catch(() => null))?.avisos || []).slice(); // avisos como "@antigo agora é @novo", cada um no seu lugar da conversa
    for (const it of itens) {
      while (avisosDm.length && avisosDm[0].t <= it.t) addAviso(textoAviso(avisosDm.shift()));
      if (it.lote) await mostrarMeuLoteDm(peer, it.lote); else await show(it.m, peer, false);
    }
    for (const a of avisosDm) addAviso(textoAviso(a));
    lembrarAvisosDaTela(peer, itens).catch(() => {});
  }
  [...msgs.keys()].forEach(renderRx);
  carregandoConversa = null; const fila = filaChegando; filaChegando = [];
  for (const m of fila) if (maisNovaQueATela(m)) await show(m, peer, false);
  if (!msgs.size) {
    const p = el("p", "empty", "Nenhuma mensagem ainda. Diga oi: só vocês dois vão ler."); p.id = "msgs-empty";
    $("messages").append(p);
  }
  } finally {
    if (carregandoConversa === peer) carregandoConversa = null; // (falhou no meio: não deixa mensagens novas presas na fila)
    if (active === peer && !local) revelarNoFim(); // (se a pessoa já abriu outra conversa, quem cuida da lista é a outra chamada; se já pintou do aparelho, a lista já está na tela e ninguém é puxado para baixo)
  }
  if (active !== peer) return;
  focoSeMouse(); // (no celular o teclado só sobe se a pessoa tocar no campo)
  markRead();
}
const voltarDaConversa = () => { fecharMencoes(); plAoSair(); $("chat").classList.remove("in-conv"); active = null; renderContacts(); updateStatus(); };
$("back").onclick = voltarDaConversa;

let carregandoConversa = null, filaChegando = []; // mensagens que chegam enquanto open() ainda carrega
async function perfilDe(id) { // perfil de alguém que me escreveu (contato, participante de grupo, ou busca no servidor)
  const p = contacts.get(id) || perfis.get(id); if (p) return p;
  const { data } = await sb.from("profiles").select("id,username,public_key,avatar").eq("id", id).maybeSingle();
  if (data) perfis.set(id, data);
  return data || null;
}
// Tudo o que chega (ao vivo ou na sincronização) passa por UMA fila: as mensagens de cada pessoa são decifradas na ordem em que foram enviadas.
let filaEntrada = Promise.resolve();
const naFila = (fn) => (filaEntrada = filaEntrada.then(fn).catch((e) => console.warn("entrada:", e?.message || e)));
// Uma linha que não veio "ao vivo" só entra na tela se for mais nova do que tudo o que já está nela: a conversa aberta mostra as mensagens mais recentes,
// e uma mensagem mais antiga que essas (fora da janela) não pode aparecer no fim da lista.
const maisNovaQueATela = (m) => { for (const id of msgs.keys()) if (id >= m.id) return false; return true; };
// aoVivo = chegou agora pelo tempo real; false = veio da sincronização (chegou com o Lacre fechado)
async function onIncoming(m, aoVivo = true) {
  if (m.sender_id === me.id) return chegouCopiaPropria(m, aoVivo); // cópia do que enviei de outro aparelho meu
  const peer = await perfilDe(m.sender_id); if (!peer) return;
  if (m.grupo_id) return chegouDoGrupo(m, peer, aoVivo);
  if (m.v === 2) { // decifra já (para andar a cadeia de chaves), mesmo com a conversa fechada
    const c = await readRow(m, peer);
    if (c.type === "reaction") { if (active?.id === peer.id) applyReaction(c, m); return; }
    if (c.type === "hello") { if (c.gr) atualizarGrupos(true).catch(() => {}); if (c.pf) atualizarPerfisContatos().catch(() => {}); return; } // (gr: algo mudou num grupo em que estamos os dois; pf: alguém mudou de nome ou foto)
    if (c.type === "delete") { await aplicarApagar(c, m); return; }
  }
  if (!contacts.has(peer.id)) contacts.set(peer.id, peer);
  tocaAtiv(peer.id, m.created_at); marcaUltima(peer.id, m.created_at);
  if (active?.id === m.sender_id && carregandoConversa === active) filaChegando.push(m); // a conversa ainda está abrindo: entra na ordem certa quando terminar
  else if (active?.id === m.sender_id) { if (aoVivo || maisNovaQueATela(m)) { $("msgs-empty")?.remove(); await show(m, active, aoVivo); markRead(); } }
  else if (aoVivo || !m.read_at) { contarNova(m.sender_id, m.id); popAviso(m, peer, null, aoVivo).catch(() => {}); }
  renderContacts();
}
// Cópia cifrada que OUTRO aparelho meu mandou para este (de mim para mim). Só vale se vier de um aparelho meu e disser de qual conversa é (conteúdo cifrado).
// Fica guardada no histórico daquela conversa como mensagem minha; a anotação "cp:<linha>" diz de qual conversa é, para a lista da conversa achá-la e para nunca decifrar duas vezes.
async function lerCopiaPropria(m) {
  if (m.recipient_id !== me.id || m.v !== 2 || !ehRef(m.de_aparelho) || !ehRef(m.para_aparelho) || m.de_aparelho === meuRef()) return null; // (a que ESTE aparelho criou também chega pelo tempo real: é só o que ele mesmo enviou)
  const ja = await metaGet(me.id, "cp:" + m.id).catch(() => null); if (ja) return { content: null, para: ja.para, jaFeita: true };
  const eu = { id: me.id, public_key: me.public_key }, chave = chaveSessao(me.id, m.de_aparelho);
  return withLock(lockChave(chave), async () => {
    const outra = await metaGet(me.id, "cp:" + m.id).catch(() => null); if (outra) return { content: null, para: outra.para, jaFeita: true };
    const h = m.header; if (!validHeader(h)) return null;
    let st = await getSession(me.id, chave, h.sid);
    if (!st) { const spk = h.init && (await getSpks(me.id)).find((k) => k.id === h.init.spk); if (!spk) return null; st = await accept(ikJwk, eu.public_key, spk, h); }
    let state, plaintext; try { ({ state, plaintext } = await ratchetDecrypt(st, m.sender_id, m.recipient_id, h, m.ciphertext)); } catch { return null; }
    let content; try { content = parseContent(toText(plaintext)); } catch { return null; }
    // (a sessão não avança: nada de aceitar o que não confere). Conversa a dois: o conteúdo diz de qual conversa é ("para"). Grupo: o grupo da linha tem de ser o do conteúdo.
    const ok = m.grupo_id ? copiaGrupoValida(m, content, me.id, meuRef()) && conteudoBate(content, m.grupo_id) : copiaPropriaValida(m, content, me.id, meuRef()) && conteudoBate(content, null, { aDois: true });
    if (!ok) return null;
    const conv = m.grupo_id || content.para;
    await commit(me.id, chave, { session: state, active: h.sid, entryId: m.id, entry: { content, at: m.created_at, mine: true, from: me.id }, hist: conv, idx: { k: "cp:" + m.id, v: { para: conv } } });
    return { content, para: conv };
  });
}
async function chegouCopiaPropria(m, aoVivo) {
  const r = await lerCopiaPropria(m); if (!r || r.jaFeita) return;
  if (m.grupo_id) return chegouCopiaDoGrupo(m, r.content, aoVivo);
  const c = r.content, conv = r.para, peer = await perfilDe(conv); if (!peer) return;
  const m2 = { id: m.id, sender_id: me.id, recipient_id: conv, grupo_id: null, created_at: m.created_at, read_at: null, v: 2 };
  if (c.type === "hello") return;
  if (c.type === "delete") { await aplicarApagar(c, m2, conv); return; }
  if (c.type === "reaction") { if (active?.id === conv) applyReaction(c, m2); return; }
  if (!contacts.has(conv)) { contacts.set(conv, peer); perfis.set(conv, peer); }
  tocaAtiv(conv, m.created_at); marcaUltima(conv, m.created_at);
  if (active?.id === conv && carregandoConversa === active) filaChegando.push(m2);
  else if (active?.id === conv) { if (aoVivo || maisNovaQueATela(m2)) { $("msgs-empty")?.remove(); await show(m2, peer, false); } }
  renderContacts();
}
// O que outro aparelho meu mandou para um grupo: entra na conversa do grupo como mensagem minha (reagir e apagar também valem aqui)
async function chegouCopiaDoGrupo(m, c, aoVivo) {
  let g = grupos.get(m.grupo_id); if (!g) { await atualizarGrupos(true).catch(() => {}); g = grupos.get(m.grupo_id); } if (!g) return;
  const m2 = { id: m.id, sender_id: me.id, recipient_id: null, grupo_id: g.id, created_at: m.created_at, read_at: null, v: 2 };
  if (c.type === "hello") return;
  if (c.type === "delete") { await aplicarApagar(c, m2); return; }
  if (c.type === "reaction") { if (active === g) applyReaction(c, m2); return; }
  tocaAtiv(g.id, m.created_at); marcaUltima(g.id, m.created_at);
  if (active === g && carregandoConversa === g) filaChegando.push(m2);
  else if (active === g) { if (aoVivo || maisNovaQueATela(m2)) { $("msgs-empty")?.remove(); mostrar(m2, c, false); } }
  renderContacts();
}
async function chegouDoGrupo(m, peer, aoVivo) {
  let g = grupos.get(m.grupo_id);
  if (!g || !g.membros.has(m.sender_id)) { await atualizarGrupos(true).catch(() => {}); g = grupos.get(m.grupo_id); } // grupo novo para este aparelho, ou pessoa que acabou de entrar
  const c = await readRow(m, peer); // decifra sempre (anda a cadeia de chaves com essa pessoa), mesmo que eu já tenha saído do grupo
  if (!g) return;
  if (c.type === "reaction") { if (active === g) applyReaction(c, m); return; }
  if (c.type === "hello") return;
  if (c.type === "delete") { await aplicarApagar(c, m); return; }
  if (c.type === "text" || c.type === "media") tocarEfeitoDaMensagem(g, m.sender_id, m); // efeito sonoro comprado na loja
  tocaAtiv(g.id, m.created_at); marcaUltima(g.id, m.created_at);
  if (active === g && carregandoConversa === g) filaChegando.push(m);
  else if (active === g) { if (aoVivo || maisNovaQueATela(m)) { $("msgs-empty")?.remove(); await mostrar(m, c, aoVivo); markRead(); } }
  else if (aoVivo || !m.read_at) { contarNova(g.id, m.id); popAviso(m, peer, g, aoVivo, c).catch(() => {}); }
  renderContacts();
}
// O que chegou com o Lacre fechado: decifra tudo, em ordem, logo ao abrir (sem isso, uma mensagem de grupo só seria lida quando eu abrisse a conversa a dois com quem a mandou).
// Bolinhas de não lida que já foram lidas em outro aparelho meu enquanto este estava fechado ou sem internet
async function reconciliarNaoLidas() {
  const ids = [...naoLidas.values()].flat().slice(-300); if (!ids.length) return;
  const { data } = await sb.from("messages").select("id,sender_id,grupo_id,read_at").in("id", ids).not("read_at", "is", null);
  for (const r of data || []) lidaEmOutroAparelho(r);
}
function sincronizar(tentativa = 0) {
  return naFila(async () => {
    const k = "lacre:sync:" + me.id; let desde = null; try { const v = localStorage.getItem(k); if (v !== null) desde = Number(v) || 0; } catch {}
    if (desde === null) { // primeira vez neste aparelho: começa de agora (o que veio antes é lido quando a conversa for aberta, como sempre foi)
      const { data, error } = await sb.from("messages").select("id").eq("recipient_id", me.id).order("id", { ascending: false }).limit(1);
      if (error) return "erro";
      try { localStorage.setItem(k, String(data?.[0]?.id ?? 0)); } catch {} // (sem mensagem nenhuma: 0, para a primeira que chegar, de qualquer número, ser buscada)
      return;
    }
    for (let pagina = 0; pagina < 20; pagina++) {
      const { data, error } = await sb.from("messages").select("*").eq("recipient_id", me.id).gt("id", desde).order("id").limit(500);
      if (error) return "erro"; // (503, rede caindo…): tenta de novo logo abaixo
      if (!data?.length) return;
      for (const m of data) { try { await onIncoming(m, false); } catch (e) { console.warn("sincronizar:", e?.message || e); } desde = m.id; }
      try { localStorage.setItem(k, String(desde)); } catch {}
      if (data.length < 500) return;
    }
  }).then((r) => {
    if (r === "erro" && tentativa < 6) setTimeout(() => sincronizar(tentativa + 1), 1500 * 2 ** tentativa); // a busca falhou: sem isso a mensagem só apareceria ao voltar para a aba
    return reconciliarNaoLidas();
  }).catch(() => {});
}

// ---------- Grupos ----------
// Aviso no meio da conversa ("@ana entrou no grupo")
function addAviso(texto) { if (!texto) return; const d = el("div", "aviso-linha"); d.append(el("span", null, texto)); const colar = !semPuxar && ($("messages").classList.contains("carregando") || pertoDoFim()); $("messages").append(d); if (colar) $("messages").scrollTop = 1e9; }
function sairDaConversa(aviso) { // fecha a conversa aberta e volta para a tela inicial
  fecharMencoes();
  plAoSair(); $("chat").classList.remove("in-conv"); active = null; carregandoConversa = null; filaChegando = []; desarmarSustosDeFora();
  $("messages").replaceChildren(); msgs.clear(); reactions.clear(); midParaId.clear(); cancelarResposta(); clearPending(); setBg(null);
  $("conv-title").textContent = "Escolha um amigo"; $("conv-av").replaceChildren(); $("conv-av").disabled = true; $("conv-av").classList.remove("grupo");
  $("send-form").hidden = true; $("send-form").classList.remove("silenciado"); $("conv-empty").hidden = false; for (const id of ["badge", "bg-btn", "safety-btn", "grupo-btn", "busca-btn"]) $(id).hidden = true; buscaFechar();
  if ($("grupo-info").open) $("grupo-info").close();
  renderContacts(); updateStatus(); if (aviso) note(aviso);
}
// A chave do grupo (que abre só o NOME) chega embrulhada por quem me adicionou
const chavesGrupo = new Map(); // id do grupo -> { ref, gk }
async function chaveDoGrupo(n) {
  const ref = JSON.stringify(n.eu.chave), c = chavesGrupo.get(n.id); if (c?.ref === ref) return c.gk;
  const proprio = n.eu.por === me.id, pub = proprio ? me.public_key : n.eu.porChave; if (!pub) throw new Error("sem a chave de quem adicionou");
  if (!proprio && (await pinStatus({ id: n.eu.por, public_key: pub })) === "changed") throw new Error("a chave de quem adicionou mudou"); // não aceito um nome vindo de uma chave que não é a que eu conhecia
  const gk = abrirEmbrulho(await decrypt(myKeys.privateKey, pub, n.eu.chave), n.id);
  chavesGrupo.set(n.id, { ref, gk }); return gk;
}
// Este aparelho anota quem estava em cada grupo: se a lista mudar, aparece um aviso na conversa (ninguém entra num grupo sem os outros verem).
function anotarMudancas(g, n) { return emFila(() => anotarMudancasJa(g, n)); }
async function anotarMudancasJa(g, n) {
  const k = "g:" + g.id, agora = Object.fromEntries(n.membros.map((p) => [p.id, p.username])), cargos = Object.fromEntries(n.membros.map((p) => [p.id, cargoDe(p)])), foto = g.foto?.p || null, avisos = [];
  let est = await metaGet(me.id, k).catch(() => null), t = Date.now();
  if (!est) { // primeira vez que este aparelho vê o grupo
    avisos.push(n.eu.por === me.id ? { tipo: "criou" } : { tipo: "adicionado", nome: n.membros.find((p) => p.id === n.eu.por)?.username || "alguém" });
    est = { membros: agora, nome: g.semNome ? null : g.nome, cargos, foto, selos: n.selos?.atualizado_em || null, avisos: [] }; t = Date.parse(n.eu.entrouEm) || t;
  } else {
    const d = diferencaMembros(est.membros || {}, agora, me.id);
    for (const p of d.entraram) avisos.push({ tipo: "entrou", id: p.id, nome: p.nome });
    for (const p of d.sairam) avisos.push({ tipo: "saiu", id: p.id, nome: p.nome });
    for (const [id, nome] of Object.entries(agora)) if (id !== me.id && id in (est.membros || {}) && est.membros[id] !== nome) avisos.push({ tipo: "renomeou", id, de: est.membros[id], nome }); // trocou de nome de usuário
    if (!g.semNome && est.nome && est.nome !== g.nome) avisos.push({ tipo: "nome", nome: g.nome });
    if (est.cargos) for (const c of diferencaCargos(est.cargos, cargos)) avisos.push({ tipo: c.para === "sub" ? "sub" : c.para === "admin" ? "admin" : "semsub", id: c.id, nome: agora[c.id] });
    if ("foto" in est && est.foto !== foto) avisos.push({ tipo: "foto", removida: !foto });
    const selosAgora = n.selos?.atualizado_em || null;
    if (selosAgora && est.selos !== undefined && est.selos !== selosAgora) avisos.push({ tipo: "selos", id: n.selos.por, nome: agora[n.selos.por], eu: n.selos.por === me.id }); // (est.selos ainda não existe em quem já via o grupo antes dos Selos: só anota, sem aviso)
    const igual = JSON.stringify(est.cargos) === JSON.stringify(cargos) && est.foto === foto && est.selos === selosAgora;
    if (!avisos.length && igual && (g.semNome || est.nome === g.nome)) return;
    est.selos = selosAgora; est.membros = agora; est.cargos = cargos; est.foto = foto; if (!g.semNome) est.nome = g.nome;
  }
  for (const a of avisos) a.t = t;
  est.avisos = [...(est.avisos || []), ...avisos].slice(-60);
  await metaPut(me.id, k, est).catch(() => {});
  if (active === g && carregandoConversa !== g) { $("msgs-empty")?.remove(); for (const a of avisos) addAviso(textoAviso(a)); }
}
let carregandoGrupos = null;
// Busca no servidor os meus grupos e quem está em cada um. fresco = precisa refletir uma mudança que acabou de acontecer.
function atualizarGrupos(fresco = false) {
  if (carregandoGrupos) return fresco ? carregandoGrupos.then(() => atualizarGrupos()) : carregandoGrupos;
  return (carregandoGrupos = (async () => {
    try {
      const { data, error } = await sb.rpc("meus_grupos"); if (error) return;
      const selosPor = new Map(((await sb.rpc("selos_resumo")).data || []).map((x) => [x.grupo_id, x])); // quando as regras dos Selos de cada grupo mudaram (para o aviso no chat)
      const vistos = new Set();
      for (const n of montarGrupos(data, me.id)) {
        vistos.add(n.id);
        const g = grupos.get(n.id) || { id: n.id, grupo: true, nome: "Grupo", membros: new Map() };
        g.membros = new Map(n.membros.map((p) => [p.id, p])); g.admin = n.eu.admin; g.sub = n.eu.sub; g.entrouEm = n.eu.entrouEm; g.foto = limpaFoto(n.foto, n.id);
        for (const p of n.membros) if (p.id !== me.id) perfis.set(p.id, p);
        g.gk = await chaveDoGrupo(n).catch(() => null);
        const nome = g.gk ? await abrirNome(g.gk, n.id, n.nomeCifrado).catch(() => null) : null;
        g.nome = nome || "Grupo"; g.semNome = !nome;
        grupos.set(n.id, g); tocaAtiv(n.id, n.eu.entrouEm);
        n.selos = selosPor.get(n.id) || null; await anotarMudancas(g, n);
      }
      for (const [id, g] of [...grupos]) if (!vistos.has(id)) { // saí, fui removido, ou o grupo acabou
        grupos.delete(id); limparNaoLidas(id); ultima.delete(id); ultimaCerta.delete(id); agendaUlt(); chavesGrupo.delete(id);
        if (active === g) sairDaConversa(g.saindo ? "" : `Você não participa mais do grupo “${g.nome}”.`);
      }
      for (const [id, g] of grupos) if (!g.pintado || g.pintado !== g.nome + "|" + (g.foto?.p || "")) { g.pintado = g.nome + "|" + (g.foto?.p || ""); if (active === g) pintarAvatarGrupo($("conv-av"), g, true); }
      if (active?.grupo) { $("conv-title").textContent = active.nome; updateStatus(); repintarCoresGrupo(); }
      if ($("cor-folha").open) desenharCor();
      if ($("grupo-info").open) desenharInfoGrupo();
      pintarSilencio();
      renderContacts();
      for (const g of grupos.values()) atualizarLoja(g).catch(() => {}); // (a loja de cada grupo: título, destaques, silêncio e avisos de compra; sem segurar a atualização da tela)
    } finally { carregandoGrupos = null; }
  })());
}
// Uma mensagem MINHA a dois no formato por aparelho (no servidor, uma linha por aparelho de quem recebeu). Só aparece aqui se ESTE aparelho a enviou (está no histórico);
// a que outro aparelho meu enviou chega como cópia para mim e aparece por ela.
async function mostrarMeuLoteDm(peer, l) {
  for (const id of l.ids) linhaParaMsg.set(id, l.id);
  const e = await getHistory(me.id, peer.id, l.id).catch(() => null); if (!e) return;
  mostrar({ id: l.id, sender_id: me.id, recipient_id: peer.id, grupo_id: null, created_at: l.created_at, read_at: l.read_at, ouvido_ate: l.ouvido_ate, ouvido_tudo: l.ouvido_tudo, ouvido_em: l.ouvido_em }, e.content, false);
}
async function mostrarMeuLote(g, l) { // uma mensagem MINHA no grupo (no servidor ela é uma linha por pessoa)
  const m = { id: l.id, sender_id: me.id, recipient_id: null, grupo_id: g.id, created_at: l.created_at, read_at: null };
  const e = await getHistory(me.id, g.id, l.id).catch(() => null);
  if (e) return mostrar(m, e.content, false);
  if (!l.avisar) return; // aviso automático (apagar…) enviado por outro aparelho meu
  addMessage(m, "Enviada por você de outro navegador ou aparelho (como o computador). Para ver aqui: exporte o histórico de lá e importe aqui, em Segurança da conta.", { err: true });
}
// Ao abrir o grupo: a cópia que outro aparelho meu mandou para este (já lida antes, ou lida agora) aparece como mensagem minha
async function mostrarCopiaDoGrupo(g, m) {
  const m2 = { id: m.id, sender_id: me.id, recipient_id: null, grupo_id: g.id, created_at: m.created_at, read_at: null, v: 2 };
  const r = await lerCopiaPropria(m).catch(() => null);
  if (r?.content && !r.jaFeita) { const c = r.content; if (c.type === "delete") return aplicarApagar(c, m2); if (c.type === "reaction") return applyReaction(c, m2); if (c.type !== "hello") mostrar(m2, c, false); return; }
  const e = await getHistory(me.id, g.id, m.id).catch(() => null); if (e) mostrar(m2, e.content, false);
}
async function abrirGrupo(g) {
  bandeja(false); fecharMencoes();
  active = g; limparNaoLidas(g.id); renderContacts(); updateStatus(); pintarSilencio(); desarmarSustosDeFora(); armarSustos(); plAoAbrir();
  pintarAvatarGrupo($("conv-av"), g, true); $("conv-av").setAttribute("aria-label", "Dados do grupo");
  $("chat").classList.add("in-conv");
  $("conv-title").textContent = g.nome;
  $("badge").hidden = false; $("conv-empty").hidden = true; $("send-form").hidden = false;
  $("bg-btn").hidden = true; $("safety-btn").hidden = true; $("grupo-btn").hidden = false; $("busca-btn").hidden = false; clearPending(); setBg(null);
  $("messages").replaceChildren(); msgs.clear(); reactions.clear(); midParaId.clear(); cancelarResposta();
  $("messages").classList.add("carregando");
  carregandoConversa = g; filaChegando = [];
  fundoChave = ""; aplicarFundoGrupo(g); atualizarFundo(g).catch(() => {}); // a foto de fundo do grupo (a da loja enquanto valer, senão a do admin)
  atualizarGrupos().catch(() => {}); // confere quem está no grupo agora
  let local = null; // o que foi pintado do próprio aparelho antes de o servidor responder
  try {
    local = await pintarDoAparelho(g, (await metaGet(me.id, "g:" + g.id).catch(() => null))?.avisos || []);
    if (active !== g) return;
    if (local) { revelarNoFim(); focoSeMouse(); } // já aparece (nas últimas mensagens) enquanto o servidor confere; no computador o foco já vai para o campo (no celular o teclado só sobe se a pessoa tocar nele)
    const [rec, meus, est] = await Promise.all([
      sb.from("messages").select("*").eq("grupo_id", g.id).eq("recipient_id", me.id).order("id", { ascending: false }).limit(200), // o que os outros mandaram (as 200 mais novas)
      sb.from("messages").select("id,created_at,avisar,para_aparelho,de_aparelho,recipient_id,read_at,ouvido_ate,ouvido_tudo,ouvido_em").eq("grupo_id", g.id).eq("sender_id", me.id).order("id", { ascending: false }).limit(1000), // o que eu mandei (uma linha por aparelho de cada pessoa)
      metaGet(me.id, "g:" + g.id).catch(() => null)]);
    if (active !== g) return;
    // (entre as linhas "para mim" vêm também as cópias que ESTE aparelho mandou aos meus outros aparelhos: essas não são para ler aqui)
    const recebidas = (rec.data || []).reverse().filter((m) => m.sender_id !== me.id || m.para_aparelho === meuRef()), cheio = (rec.data || []).length === 200, corte = cheio && recebidas.length ? recebidas[0].id : 0, corteT = cheio && recebidas.length ? Date.parse(recebidas[0].created_at) : 0;
    const itens = [
      ...recebidas.map((m) => ({ t: Date.parse(m.created_at), id: m.id, m })),
      ...lotesGrupo(meus.data, (meus.data || []).length === 1000).filter((l) => l.id >= corte && !loteDeOutroAparelho(l, meuRef())).map((l) => ({ t: Date.parse(l.created_at), id: l.id, lote: l })), // (o que OUTRO aparelho meu enviou aparece pela cópia que ele mandou para este)
      ...(est?.avisos || []).filter((a) => a.t >= corteT).map((a) => ({ t: a.t, id: 0, aviso: a }))].sort((a, b) => a.t - b.t || a.id - b.id);
    const colocar = async (it) => {
      if (it.aviso) addAviso(textoAviso(it.aviso));
      else if (it.lote) await mostrarMeuLote(g, it.lote);
      else if (it.m.sender_id === me.id) await mostrarCopiaDoGrupo(g, it.m);
      else { const p = await perfilDe(it.m.sender_id); if (p) await show(it.m, p, false); }
    };
    const faltam = [];
    if (local) { // o servidor só confere: o que já está na tela é atualizado, e só entra o que o aparelho ainda não tinha (nunca se apaga nem se refaz a lista)
      for (const it of itens) { if (it.aviso || atualizaNaTela(it.id, it.m, it.lote)) continue; if (!it.lote && local.conhecidos.has(it.id)) continue; faltam.push(it); }
      const perto = pertoDoFim(), topoAntes = $("messages").scrollTop;
      for (const it of faltam) { const antiga = it.t <= local.tMax; semPuxar = antiga; try { await colocar(it); } finally { semPuxar = false; } if (antiga) { posicionarPelaHora(it.id); const e = msgs.get(it.id); if (e) ajustarAutores(e.wrap.previousElementSibling, e.wrap, e.wrap.nextElementSibling); } } // (mais antiga que a já pintada: entra no lugar certo pela hora)
      if (perto && faltam.length && Math.abs($("messages").scrollTop - topoAntes) < 4) $("messages").scrollTop = $("messages").scrollHeight; // (só se a pessoa não mexeu na tela nesse meio-tempo)
      lembrarAvisosDaTela(g, faltam).catch(() => {});
    } else { for (const it of itens) await colocar(it); lembrarAvisosDaTela(g, itens.filter((it) => !it.aviso)).catch(() => {}); }
    [...msgs.keys()].forEach(renderRx);
    aplicarVistosDoGrupo(g, meus.data, (meus.data || []).length === 1000);
    carregandoConversa = null; const fila = filaChegando; filaChegando = [];
    for (const m of fila) { if (!maisNovaQueATela(m)) continue; if (m.sender_id === me.id) { const e = await getHistory(me.id, g.id, m.id).catch(() => null); if (e) mostrar(m, e.content, false); } else { const p = await perfilDe(m.sender_id); if (p) await show(m, p, false); } }
    if (!$("messages").childElementCount) {
      const p = el("p", "empty", "Nenhuma mensagem ainda. Diga oi: só quem está no grupo vai ler."); p.id = "msgs-empty";
      $("messages").append(p);
    }
  } finally {
    if (carregandoConversa === g) carregandoConversa = null;
    if (active === g && !local) revelarNoFim(); // (já pintou do aparelho: a lista já está na tela e ninguém é puxado para baixo)
  }
  if (active !== g) return;
  focoSeMouse(); // (no celular o teclado só sobe se a pessoa tocar no campo)
  markRead();
}

// ----- criar, adicionar, remover, sair, mudar o nome -----
const embrulharPara = (gk, grupoId, p) => encrypt(myKeys.privateKey, p.public_key, embrulho(gk, grupoId)); // só essa pessoa (e eu) abrimos
const erroGrupo = (e) => { const m = e?.message || "", quem = (id) => "@" + (perfis.get(id)?.username || contacts.get(id)?.username || "essa pessoa");
  return /nao_conversou/.test(m) ? `${quem(e.details)} ainda não trocou mensagens com você. Só entra num grupo seu quem já conversou com você (e respondeu).`
    : /grupos_demais_dela/.test(m) ? `${quem(e.details)} já está em grupos demais.`
    : /grupos_demais/.test(m) ? "Você já está em 50 grupos. Saia de algum para criar outro."
    : /grupo_cheio|tamanho_do_grupo/.test(m) ? `Um grupo tem no máximo ${MAX_MEMBROS} pessoas.`
    : /so_admin/.test(m) ? "Só quem é admin do grupo pode fazer isso."
    : /sem_permissao/.test(m) ? "Você não tem permissão para fazer isso neste grupo."
    : /alvo_invalido/.test(m) ? "Não dá para dar esse cargo a essa pessoa."
    : /foto_invalida/.test(m) ? "Não foi possível usar essa foto. Tente outra."
    : /cor_em_uso/.test(m) ? "Essa cor acabou de ser escolhida por outra pessoa. Escolha outra."
    : /cor_invalida/.test(m) ? "Essa cor não é válida."
    : e?.code === "PIN" ? `A chave de @${e.peer?.username} mudou. Abra a conversa com essa pessoa e confira o código de segurança antes.`
    : limitado(e) ? "Muitas mudanças em pouco tempo. Espere um minuto e tente de novo."
    : "Não foi possível agora. Verifique a conexão e tente de novo."; };
// "Algo mudou no grupo": um toque cifrado (sem conteúdo) para o Lacre de cada pessoa atualizar a lista na hora
async function avisarMudanca(pessoas) {
  const l = [...new Map(pessoas.filter((p) => p.id !== me.id).map((p) => [p.id, p])).values()]; if (!l.length) return;
  try { await enviarVarios(l, { type: "hello", gr: 1 }, { avisar: false }); } catch {}
}
async function criarGrupo(nome, pessoas) {
  for (const p of pessoas) if ((await pinStatus(p)) === "changed") throw Object.assign(new Error("chave mudou"), { code: "PIN", peer: p });
  const id = crypto.randomUUID(), gk = novaChave();
  const [nomeCifrado, minha, membros] = await Promise.all([cifrarNome(gk, id, nome), embrulharPara(gk, id, me), Promise.all(pessoas.map(async (p) => ({ id: p.id, chave: await embrulharPara(gk, id, p) })))]);
  const { error } = await sb.rpc("criar_grupo", { p_id: id, p_nome: nomeCifrado, p_chave: minha, p_membros: membros });
  if (error) throw error;
  await atualizarGrupos(true); avisarMudanca(pessoas);
  return grupos.get(id);
}
async function adicionarAoGrupo(g, pessoas) {
  if (!g.gk) throw new Error("sem a chave do grupo");
  const antes = [...g.membros.values()];
  for (const p of pessoas) {
    if ((await pinStatus(p)) === "changed") throw Object.assign(new Error("chave mudou"), { code: "PIN", peer: p });
    const { error } = await sb.rpc("grupo_adicionar", { p_grupo: g.id, p_user: p.id, p_chave: await embrulharPara(g.gk, g.id, p) });
    if (error) { await atualizarGrupos(true).catch(() => {}); throw error; }
  }
  await atualizarGrupos(true); avisarMudanca([...antes, ...pessoas]);
}
async function removerDoGrupo(g, p) {
  const r = await choose(`Remover @${p.username}?`, `@${p.username} deixa de receber as mensagens de “${g.nome}”. O que essa pessoa já recebeu continua no aparelho dela.`, [
    { label: "Remover do grupo", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]);
  if (r !== "sim") return;
  const todos = [...g.membros.values()];
  const { error } = await sb.rpc("grupo_remover", { p_grupo: g.id, p_user: p.id });
  if (error) { msgGrupo(erroGrupo(error)); return; }
  await atualizarGrupos(true); avisarMudanca(todos);
}
// ----- tela "Dados do grupo" -----
let giGrupo = null;
const msgGrupo = (t, ok) => { const m = $("gi-msg"); m.textContent = t; m.className = "pg-msg" + (ok ? " ok" : ""); };
function abrirInfoGrupo(g) { giGrupo = g; msgGrupo(""); desenharInfoGrupo(); $("grupo-info").showModal(); atualizarGrupos().catch(() => {}); atualizarFundo(g).then(() => { if ($("grupo-info").open) desenharInfoGrupo(); }).catch(() => {}); }
function desenharInfoGrupo() {
  const g = giGrupo && grupos.get(giGrupo.id); if (!g) { if ($("grupo-info").open) $("grupo-info").close(); return; }
  const meu = cargoDe({ admin: g.admin, sub: g.sub });
  pintarAvatarGrupo($("gi-av"), g); $("gi-nome").textContent = g.nome; $("gi-sub").textContent = "Grupo · " + contagem(g.membros.size);
  $("gi-foto-btn").hidden = !g.admin || !g.gk; $("gi-foto-rm").hidden = !g.admin || !g.foto;
  { const f = fundosPor.get(g.id); $("gi-fundo").hidden = !g.admin || !g.gk; $("gi-fundo-rm").hidden = !g.admin || !f?.admin; $("gi-fundo-sub").textContent = f?.loja?.ate > Date.now() ? `Uma foto de fundo da loja vale até ${horaFim(f.loja.ate)}; depois volta a sua.` : f?.admin ? "Aparece atrás das mensagens, para todos" : "Nenhuma ainda: aparece atrás das mensagens, para todos"; }
  { const c = g.membros.get(me.id)?.cor, st = estilosDaCor(c); $("gi-cor-nome").textContent = nomeDaCor(c); $("gi-cor-sw").style.setProperty("--c", st?.claro.forte || "transparent"); }
  $("gi-convite").hidden = !g.admin || !g.gk; cvPintarDados(g);
  $("gi-renomear").hidden = !g.admin || !g.gk; $("gi-add").hidden = !g.admin || !g.gk || g.membros.size >= MAX_MEMBROS;
  $("gi-cont").textContent = `Participantes · ${g.membros.size} de ${MAX_MEMBROS}`;
  const ordem = [...g.membros.values()].sort((a, b) => (b.id === me.id) - (a.id === me.id) || b.admin - a.admin || b.sub - a.sub || a.username.localeCompare(b.username));
  $("gi-lista").replaceChildren(...ordem.map((p) => {
    const row = el("div", "linha info pessoa"), av = el("span", "avatar"), tx = el("span", "tx"), tit = el("span", "ap-tit"), eu = p.id === me.id, cargo = cargoDe(p);
    row.dataset.uid = p.id; pintarAvatar(av, p, true);
    tit.append(el("b", null, "@" + p.username + (eu ? " (você)" : ""))); if (cargo === "admin") tit.append(el("span", "selo-estado", "admin")); if (cargo === "sub") tit.append(el("span", "selo-estado sub", "sub-admin"));
    tx.append(tit); row.append(av, tx);
    const botao = (cls, rotulo, caminhos, fn) => { const b = el("button", "so-icone " + cls); b.type = "button"; b.setAttribute("aria-label", rotulo); b.title = rotulo; b.append(svgIcone(caminhos)); b.onclick = fn; row.append(b); };
    if (!eu) botao("conversar", "Conversar com @" + p.username, ["M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"], () => { $("grupo-info").close(); if (!contacts.has(p.id)) contacts.set(p.id, { id: p.id, username: p.username, public_key: p.public_key, avatar: p.avatar }); tocaAtiv(p.id, Date.now()); open(contacts.get(p.id)); });
    if (!eu && podeDarCargo(meu, cargo)) botao("cargo", cargo === "sub" ? "Tirar o cargo de sub-admin de @" + p.username : "Tornar @" + p.username + " sub-admin",
      cargo === "sub" ? ["M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z", "M9 9l6 6M15 9l-6 6"] : ["M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z", "M9 12l2 2 4-4"], () => mudarCargo(g, p, cargo !== "sub"));
    if (!eu && podeRemover(meu, cargo)) botao("perigo remover", "Remover @" + p.username + " do grupo", ["M6 6l12 12M18 6L6 18"], () => removerDoGrupo(g, p));
    return row;
  }));
}

// ---------- Estatísticas do grupo ----------
// Tempo de tela: conta de 5 em 5 s enquanto o chat DESTE grupo está aberto, a aba visível e a pessoa mexendo (toque, tecla, rolagem nos últimos 60 s); manda ao servidor a cada ~60 s.
let telaGrupo = null, telaSeg = 0, ultimoToque = Date.now();
for (const ev of ["pointerdown", "keydown", "scroll", "touchstart", "wheel"]) addEventListener(ev, () => { ultimoToque = Date.now(); }, { passive: true, capture: true });
async function enviarTela() {
  const g = telaGrupo, n = Math.min(120, telaSeg); if (!g || n < 1) return; telaSeg -= n;
  const { error } = await sb.rpc("grupo_tela", { p_grupo: g, p_segundos: n }); if (error && error.code !== "PT429" && error.code !== "42501") telaSeg += n; // (falha de rede: tenta de novo; limite ou saída do grupo: descarta)
}
setInterval(() => {
  const g = active?.grupo ? active.id : null;
  if (g !== telaGrupo) { const velho = telaGrupo; if (velho) { enviarTela().catch(() => {}); publicarDoHistorico(velho); } telaGrupo = g; telaSeg = 0; if (g) publicarDoHistorico(g); }
  if (g && document.visibilityState === "visible" && Date.now() - ultimoToque < 60000) { telaSeg += 5; if (telaSeg >= 60) enviarTela().catch(() => {}); }
}, 5000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") enviarTela().catch(() => {}); });

// O que eu enviei, por dia, vai para o servidor (só contagens): assim o outro aparelho meu e os dos outros membros mostram o mesmo número. No máximo 1 envio por minuto por grupo.
const enviadasEm = new Map();
async function publicarEnviadas(g, local, forcar = false) {
  if (!forcar && Date.now() - (enviadasEm.get(g.id) || 0) < 60000) return;
  const dias = publicavel(local.get(me.id), primeiroDia("mes", new Date(Date.now() - 5 * 864e5))); if (!dias.length) return;
  enviadasEm.set(g.id, Date.now()); await sb.rpc("grupo_enviadas", { p_grupo: g.id, p_dias: dias });
}
async function publicarDoHistorico(id) { const g = grupos.get(id); if (!g) return; const local = porDia(await todoHistorico(me.id, id).catch(() => []), [...g.membros.values()]); await publicarEnviadas(g, local).catch(() => {}); }
let estPeriodo = "hoje", estAberto = null, estGrupo = null, estDados = null;
const msgEst = (t) => { $("est-msg").textContent = t; };
async function abrirEstatisticas(g) {
  estGrupo = g; estDados = null; estAberto = null; msgEst(""); $("est-lista").replaceChildren(); $("est-resumo").textContent = "Carregando…"; $("grupo-est").showModal();
  if (telaGrupo === g.id) await enviarTela().catch(() => {}); // (o meu tempo de agora entra na conta)
  const hist = await todoHistorico(me.id, g.id).catch(() => []), local = porDia(hist, [...g.membros.values()]);
  await publicarEnviadas(g, local, true); // (o que eu enviei entra no servidor antes de eu ler: os outros aparelhos passam a contar igual)
  const tela = await sb.rpc("grupo_estatisticas", { p_grupo: g.id });
  if (estGrupo !== g) return;
  if (tela.error) msgEst("Não foi possível carregar o tempo na tela agora.");
  estDados = { local, tela: tela.data || [] }; desenharEstatisticas();
}
function desenharEstatisticas() {
  const g = estGrupo && grupos.get(estGrupo.id); if (!g || !estDados) return;
  const membros = [...g.membros.values()], desde = primeiroDia(estPeriodo), hoje = diaLocal(Date.now());
  const cont = resumir(mesclar(estDados.local, estDados.tela), desde), tela = somarTela(estDados.tela, desde), lista = ranking(membros, cont, tela);
  const total = totalDe(cont), nome = { hoje: "hoje", semana: "nesta semana", mes: "neste mês" }[estPeriodo];
  $("est-resumo").textContent = `${total === 1 ? "1 mensagem" : total + " mensagens"} ${nome} no grupo`;
  for (const b of $("grupo-est").querySelectorAll(".est-abas button")) b.setAttribute("aria-selected", String(b.dataset.p === estPeriodo));
  $("est-lista").replaceChildren(...lista.map(({ p, c, seg }, i) => {
    const eu = p.id === me.id, wrap = el("div", "est-pessoa" + (eu ? " eu" : "")), b = el("button", "est-linha"), av = el("span", "avatar"), nm = el("span", "est-nome"), n = el("span", "est-num");
    b.type = "button"; b.setAttribute("aria-expanded", String(estAberto === p.id)); pintarAvatar(av, p, false);
    const seq = sequencia(c.dias, hoje), sub = [tempoTexto(seg) + " na tela", seq > 1 ? "🔥 " + textoSequencia(seq) : ""].filter(Boolean).join(" · ");
    nm.append(el("b", null, "@" + p.username + (eu ? " (você)" : "")), el("small", null, sub));
    n.append(String(c.total), el("small", null, c.total === 1 ? "mensagem" : "mensagens")); { const st = estilosDaCor(p.cor); if (st) n.style.setProperty("--c", st.claro.forte); }
    b.append(el("span", "est-pos", String(i + 1)), av, nm, n); b.onclick = () => { estAberto = estAberto === p.id ? null : p.id; desenharEstatisticas(); };
    wrap.append(b);
    if (estAberto === p.id) {
      const mais = el("div", "est-mais"), chips = el("div", "est-chips"), ln = (r, v) => { const d = el("div", "est-ln"); d.append(el("span", null, r), el("b", null, String(v))); return d; };
      for (const [k, r] of [["texto", "texto"], ["foto", "fotos"], ["video", "vídeos"], ["audio", "áudios"], ["figurinha", "figurinhas"]]) chips.append(el("span", null, `${c[k]} ${r}`));
      mais.append(chips, ln("Respostas", c.respostas), ln("Citou (@) / foi citado", `${c.citou} / ${c.citada}`), ln("Sequência", seq ? textoSequencia(seq) : "—"), ln("No grupo", noGrupoHa(p.entrou_em).replace("No grupo há ", "há ")));
      wrap.append(mais);
    }
    return wrap;
  }));
}
$("gi-est").onclick = () => { if (giGrupo) abrirEstatisticas(giGrupo).catch(() => msgEst("Não foi possível abrir agora.")); };
for (const b of $("grupo-est").querySelectorAll(".est-abas button")) b.onclick = () => { estPeriodo = b.dataset.p; estAberto = null; desenharEstatisticas(); };
$("grupo-est").addEventListener("close", () => { estGrupo = null; estDados = null; });

// ---------- Selos ----------
// A moeda do grupo. O servidor calcula os ganhos (envios, arquivos, dias, entrada) pelas regras que o admin define; aqui só se mostra o saldo e se edita a regra.
const SVGNS = "http://www.w3.org/2000/svg";
function seloIcone(tam = 20, pendente = false) {
  const s = document.createElementNS(SVGNS, "svg"), u = document.createElementNS(SVGNS, "use");
  s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("width", String(tam)); s.setAttribute("height", String(tam)); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "selo-ico" + (pendente ? " pend" : ""));
  u.setAttribute("href", "#selo"); s.append(u); return s;
}
let slGrupo = null, slDados = null, srRascunho = null, srAntes = null;
const msgSelos = (t) => { $("sl-msg").textContent = t; };
async function abrirSelos(g) {
  slGrupo = g; slDados = null; msgSelos(""); $("sl-lista").replaceChildren(); $("sl-regras").replaceChildren(); $("sl-meu").replaceChildren(el("span", "t", "Carregando…")); $("sl-editar").hidden = true; $("selos").showModal();
  await carregarSelos(g);
}
async function carregarSelos(g) {
  const [s, r, col] = await Promise.all([sb.rpc("selo_saldo", { p_grupo: g.id }), sb.rpc("selo_regras_ver", { p_grupo: g.id }), sb.rpc("selo_coleta_hoje", { p_grupo: g.id }), atualizarLoja(g).catch(() => null)]);
  if (slGrupo !== g) return;
  if (s.error || r.error) { msgSelos("Não foi possível carregar os Selos agora."); $("sl-meu").replaceChildren(); return; }
  lojaRegras.set(g.id, limpaRegras(r.data?.[0]?.regras)); slDados = { coletou: col?.data === true, regras: limpaRegras(r.data?.[0]?.regras), saldo: new Map((s.data || []).map(saldoLimpo).map((x) => [x.id, x])) }; desenharSelos();
}
function desenharSelos() {
  const g = slGrupo && grupos.get(slGrupo.id); if (!g || !slDados) return;
  const tem = (x) => slDados.saldo.get(x)?.saldo || 0, meu = tem(me.id);
  const n = el("span", "n", String(meu)), t = el("span", "t"); t.append(n, el("small", null, meu === 1 ? "Selo" : "Selos"));
  $("sl-meu").replaceChildren(seloIcone(48), t);
  const ordem = [...g.membros.values()].sort((a, b) => tem(b.id) - tem(a.id) || a.username.localeCompare(b.username));
  $("sl-lista").replaceChildren(...ordem.map((p) => {
    const eu = p.id === me.id, row = el("div", "sl-pessoa" + (eu ? " eu" : "")), av = el("span", "avatar"), nm = el("span", "nm"), sal = el("span", "sal");
    pintarAvatar(av, p, false); nm.append(el("b", null, "@" + p.username + (eu ? " (você)" : ""))); { const t = tituloTexto(lojas.get(g.id)?.titulos.get(p.id)); if (t) nm.append(el("small", "titulo-loja", t)); }
    sal.append(seloIcone(22), String(tem(p.id))); row.append(av, nm, sal); return row;
  }));
  desenharColeta(g); desenharLojaCartoes(g, meu);
  const fs = frasesLigadas(slDados.regras);
  $("sl-regras").replaceChildren(...(fs.length ? fs.map((f) => el("li", null, f.texto)) : [el("li", "vazio", g.admin ? "Ainda não há regras. Toque em “Editar regras” para escolher como ganhar Selos." : "O admin ainda não definiu como ganhar Selos.")]));
  $("sl-editar").hidden = !g.admin;
}
$("gi-selos").onclick = () => { if (giGrupo) abrirSelos(giGrupo).catch(() => msgSelos("Não foi possível abrir agora.")); };
$("selos").addEventListener("close", () => { slGrupo = null; slDados = null; });
$("sl-editar").onclick = () => { if (slGrupo?.admin && slDados) abrirRegras(slGrupo); };

// ---------- Novidades: o que mudou em cada atualização ----------
// A lista fica em novidades.js. O ponto rosa no menu da conta some quando a pessoa abre a tela (o último id visto fica só neste aparelho).
const NOV_CHAVE = "lacre:novidades", NOV_ABERTAS = 3;
const lerNovVisto = () => { try { return limpaVisto(localStorage.getItem(NOV_CHAVE)); } catch { return null; } };
function pintarPontoNovidades() { const tem = novosDesde(NOVIDADES, lerNovVisto()).length > 0; $("nov-ponto").hidden = !tem; $("nov-aviso").hidden = !tem; }
let novTema = "tudo", novTodas = false, novNovos = new Set();
function desenharNovidades() {
  const presentes = temasPresentes(NOVIDADES), v = new URL(import.meta.url).searchParams.get("v");
  $("nov-versao").replaceChildren(...(v ? ["Você está na versão ", el("b", null, v)] : []));
  const chip = (tema, nome) => { const b = el("button", null, nome); b.type = "button"; b.dataset.tema = tema; b.setAttribute("aria-pressed", String(novTema === tema)); b.onclick = () => { novTema = tema; desenharNovidades(); }; return b; };
  $("nov-chips").replaceChildren(chip("tudo", "Tudo"), ...presentes.map((t) => chip(t.tema, t.nome)));
  const lista = filtrar(NOVIDADES, novTema), visiveis = novTodas ? lista : lista.filter((e, k) => k < NOV_ABERTAS || novNovos.has(e.id)), cartoes = visiveis.map((e, k) => {
    const c = el("div", "nov-cd" + (k > 0 && !novNovos.has(e.id) ? " vel" : "")), tp = el("div", "nov-tp"); c.dataset.id = e.id;
    if (novNovos.has(e.id)) tp.append(el("span", "nov-novo", "NOVO")); tp.append(el("span", null, dataCurta(e.data))); c.append(tp);
    const grupos = agruparPorTema(e.itens), subtitulos = novTema === "tudo" && grupos.length > 1; // (no filtro por assunto não precisa de subtítulo)
    for (const g of grupos) { if (subtitulos) c.append(el("div", "nov-gr", g.nome)); for (const i of g.itens) { const ln = el("div", "nov-ln"), tx = el("div"); tx.append(el("b", null, i.titulo), el("small", null, i.texto)); ln.append(el("span", "nov-em", i.icone), tx); c.append(ln); } }
    return c;
  });
  const mais = lista.length > visiveis.length || novTodas ? [(() => { const b = el("button", "nov-mais"); b.type = "button"; b.id = "nov-mais"; b.append(el("span", null, novTodas ? "Mostrar só as mais novas" : `Ver atualizações antigas (${lista.length - visiveis.length})`), el("span", null, novTodas ? "‹" : "›")); b.onclick = () => { novTodas = !novTodas; desenharNovidades(); }; return b; })()] : [];
  $("nov-lista").replaceChildren(...(cartoes.length ? cartoes : [el("div", "nov-vazio", "Nada novo neste assunto.")]), ...mais);
}
$("nov-btn").onclick = () => {
  novNovos = new Set(novosDesde(NOVIDADES, lerNovVisto()).map((e) => e.id)); novTema = "tudo"; novTodas = false; desenharNovidades(); $("novidades").showModal();
  try { localStorage.setItem(NOV_CHAVE, maisNovaId(NOVIDADES)); } catch {} pintarPontoNovidades(); // (o ponto some ao abrir; os cartões "NOVO" ficam marcados enquanto a tela está aberta)
};
pintarPontoNovidades();

// ---------- Sugestões: quadro público de ideias (só para quem tem conta) ----------
// Notas coloridas com a data de envio; o nome só aparece se a pessoa escolheu. O servidor guarda o autor (para o limite diário e para apagar a própria nota), mas nunca o entrega quando a pessoa ficou anônima.
const SG_NOME = "lacre:sug-nome", sg = { ordem: "recentes", itens: [], fim: false, carregando: false, geracao: 0, resumo: null, obs: null, apagar: null };
const lerSgNome = () => { try { return localStorage.getItem(SG_NOME) !== "0"; } catch { return true; } };
function svgSug(formas, { cheio = false, tam = "16" } = {}) { // ícones pelo DOM (o projeto não usa innerHTML)
  const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg");
  for (const [k, v] of Object.entries({ width: tam, height: tam, viewBox: "0 0 24 24", fill: cheio ? "currentColor" : "none", stroke: cheio ? "none" : "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) s.setAttribute(k, v);
  for (const [tag, attrs] of formas) { const e = document.createElementNS(ns, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); s.append(e); }
  return s;
}
const iconeCoracao = () => svgSug([["path", { d: "M12 20.5S3.5 15.3 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.1-8.5 11.3-8.5 11.3z" }]]);
const iconeMascara = () => svgSug([["path", { d: "M12 3C7 3 3.5 6.5 3.5 11v1c0 3.3 1.6 5.7 4.2 6.3.8.2 1.6-.2 2-.9l.6-1.1c.4-.7 1.2-1.1 1.7-1.1s1.3.4 1.7 1.1l.6 1.1c.4.7 1.2 1.1 2 .9 2.6-.6 4.2-3 4.2-6.3v-1C20.5 6.5 17 3 12 3Z" }], ["circle", { cx: "8.6", cy: "12.2", r: "1.4" }], ["circle", { cx: "15.4", cy: "12.2", r: "1.4" }]], { cheio: true, tam: "15" });
const msgSug = (t) => { $("sg-info").dataset.aviso = t ? "1" : ""; if (t) { $("sg-info").replaceChildren(el("span", null, t)); } else desenharInfoSug(); };
function desenharInfoSug() {
  const r = sg.resumo, restam = r ? restantesHoje(r.hoje, r.limite) : null, n = limpaSugestao($("sg-texto").value).length, nome = $("sg-nome").getAttribute("aria-pressed") === "true";
  if (!$("sg-info").dataset.aviso) $("sg-info").replaceChildren(el("span", null, nome ? "Seu @usuário aparece. Toque nele para ficar anônimo." : "Anônimo: ninguém vê quem mandou."), el("span", null, `${n}/${MAX_SUGESTAO}${restam === null ? "" : ` · restam ${restam} hoje`}`));
  $("sg-enviar").disabled = n < 1 || n > MAX_SUGESTAO || restam === 0 || sg.enviando === true;
}
function desenharNomeSug() {
  const on = lerSgNome(), b = $("sg-nome"); b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? `Mostrar meu nome: ligado. Vai aparecer ${$("nome-txt").textContent}` : "Mostrar meu nome: desligado. A sugestão vai aparecer como anônima");
  b.replaceChildren(...(on ? [document.createTextNode($("nome-txt").textContent || "@eu")] : [iconeMascara(), document.createTextNode("anônimo")]));
}
function notaSug(s) {
  const nota = el("article", `sg-nota n${corDaNota(s.id)}`), t = el("time", "sg-carimbo", dataCarimbo(s.criado)); t.dateTime = s.criado; nota.dataset.id = String(s.id);
  const por = el("span", "sg-por"); if (s.autor) por.textContent = `— @${s.autor}`; else por.append(document.createTextNode("— "), iconeMascara(), document.createTextNode(" anônimo"));
  const like = el("button", "sg-like"), cont = el("span", null, String(s.curtidas)); like.type = "button"; like.setAttribute("aria-pressed", String(s.euCurti)); like.setAttribute("aria-label", `${s.euCurti ? "Tirar a curtida" : "Curtir"} (${s.curtidas})`); like.append(iconeCoracao(), cont);
  like.onclick = () => curtirSug(s, like, cont);
  const acoes = el("div", "sg-acoes"); acoes.append(like);
  if (s.minha) { const ap = el("button", "sg-apagar", "Apagar"); ap.type = "button"; ap.onclick = () => apagarSug(s, nota, ap); acoes.append(ap); }
  nota.append(el("p", null, s.texto), t, por, acoes); return nota;
}
async function curtirSug(s, like, cont) {
  const ligar = !s.euCurti; like.disabled = true; s.euCurti = ligar; s.curtidas = Math.max(0, s.curtidas + (ligar ? 1 : -1)); cont.textContent = String(s.curtidas); like.setAttribute("aria-pressed", String(ligar)); like.setAttribute("aria-label", `${ligar ? "Tirar a curtida" : "Curtir"} (${s.curtidas})`);
  const { data, error } = await sb.rpc("sugestao_curtir", { p_id: s.id, p_curtir: ligar }); like.disabled = false;
  if (error) { s.euCurti = !ligar; s.curtidas = Math.max(0, s.curtidas + (ligar ? -1 : 1)); cont.textContent = String(s.curtidas); like.setAttribute("aria-pressed", String(!ligar)); msgSug(erroSugestao(error)); setTimeout(() => msgSug(""), 4000); return; }
  if (Number.isSafeInteger(data)) { s.curtidas = data; cont.textContent = String(data); like.setAttribute("aria-label", `${s.euCurti ? "Tirar a curtida" : "Curtir"} (${data})`); }
}
async function apagarSug(s, nota, ap) { // dois toques: o primeiro pede confirmação (some se a pessoa não tocar de novo)
  if (!ap.classList.contains("confirma")) { clearTimeout(sg.apagar); ap.classList.add("confirma"); ap.textContent = "Apagar mesmo?"; sg.apagar = setTimeout(() => { ap.classList.remove("confirma"); ap.textContent = "Apagar"; }, 4000); return; }
  clearTimeout(sg.apagar); ap.disabled = true; const { error } = await sb.rpc("sugestao_apagar", { p_id: s.id });
  if (error && !/nao_existe/.test(String(error.message))) { ap.disabled = false; msgSug(erroSugestao(error)); setTimeout(() => msgSug(""), 4000); return; }
  sg.itens = sg.itens.filter((x) => x.id !== s.id); nota.remove(); await carregarResumoSug(); $("sg-vazio").hidden = sg.itens.length > 0;
}
async function carregarResumoSug() {
  const { data } = await sb.rpc("sugestao_resumo"), r = Array.isArray(data) ? data[0] : data; if (!r) return;
  sg.resumo = { total: Number(r.total) || 0, hoje: Number(r.hoje) || 0, limite: Number(r.limite) || MAX_POR_DIA };
  $("sg-resumo").textContent = `${sg.resumo.total} ${sg.resumo.total === 1 ? "sugestão" : "sugestões"} · públicas, só para quem tem conta`; desenharInfoSug();
}
async function carregarMaisSug(zerar = false) {
  if (zerar) { sg.geracao++; sg.itens = []; sg.fim = false; sg.carregando = false; $("sg-quadro").replaceChildren(); $("sg-fim").hidden = true; $("sg-vazio").hidden = true; sg.obs?.disconnect(); }
  if (sg.carregando || sg.fim) return; sg.carregando = true; const g = sg.geracao;
  const { data, error } = await sb.rpc("sugestao_lista", { p_ordem: sg.ordem, p_offset: sg.itens.length, p_limite: POR_PAGINA });
  if (g !== sg.geracao) return; sg.carregando = false;
  if (error) { $("sg-fim").hidden = false; $("sg-fim").textContent = "Não foi possível carregar as sugestões agora."; return; }
  const novas = limpaSugestoes(data).filter((s) => !sg.itens.some((x) => x.id === s.id)); sg.itens.push(...novas); $("sg-quadro").append(...novas.map(notaSug));
  sg.fim = !Array.isArray(data) || data.length < POR_PAGINA; $("sg-vazio").hidden = sg.itens.length > 0; $("sg-fim").hidden = !(sg.fim && sg.itens.length > POR_PAGINA); $("sg-fim").textContent = "Fim das sugestões.";
  if (!sg.fim && typeof IntersectionObserver === "function") { sg.obs?.disconnect(); sg.obs = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) carregarMaisSug(); }, { root: $("sugestoes").querySelector(".pg-corpo"), rootMargin: "300px" }); sg.obs.observe($("sg-quadro").lastElementChild); }
}
$("sug-btn").onclick = () => {
  sg.ordem = "recentes"; for (const b of $("sg-ordem").children) b.setAttribute("aria-pressed", String(b.dataset.ordem === "recentes"));
  $("sg-texto").value = ""; $("sg-texto").style.height = ""; sg.enviando = false; desenharNomeSug(); msgSug(""); $("sugestoes").showModal(); $("sugestoes").querySelector(".pg-corpo").scrollTop = 0;
  carregarResumoSug().catch(() => {}); carregarMaisSug(true).catch(() => {});
};
$("sugestoes").addEventListener("close", () => { sg.obs?.disconnect(); sg.geracao++; clearTimeout(sg.apagar); });
for (const b of $("sg-ordem").children) b.onclick = () => { if (sg.ordem === b.dataset.ordem) return; sg.ordem = b.dataset.ordem; for (const x of $("sg-ordem").children) x.setAttribute("aria-pressed", String(x === b)); $("sugestoes").querySelector(".pg-corpo").scrollTop = 0; carregarMaisSug(true).catch(() => {}); };
$("sg-nome").onclick = () => { try { localStorage.setItem(SG_NOME, lerSgNome() ? "0" : "1"); } catch {} desenharNomeSug(); desenharInfoSug(); };
$("sg-texto").oninput = () => { const t = $("sg-texto"); t.style.height = "auto"; t.style.height = Math.min(120, t.scrollHeight) + "px"; if ($("sg-info").dataset.aviso) $("sg-info").dataset.aviso = ""; desenharInfoSug(); };
$("sg-enviar").onclick = async () => {
  const texto = limpaSugestao($("sg-texto").value); if (!texto || texto.length > MAX_SUGESTAO || sg.enviando) return;
  sg.enviando = true; $("sg-enviar").disabled = true; const { error } = await sb.rpc("sugestao_enviar", { p_texto: texto, p_mostrar_nome: lerSgNome() }); sg.enviando = false;
  if (error) { await carregarResumoSug().catch(() => {}); msgSug(erroSugestao(error)); return; }
  $("sg-texto").value = ""; $("sg-texto").style.height = ""; sg.ordem = "recentes"; for (const b of $("sg-ordem").children) b.setAttribute("aria-pressed", String(b.dataset.ordem === "recentes"));
  $("sg-info").dataset.aviso = ""; await carregarResumoSug().catch(() => {}); $("sugestoes").querySelector(".pg-corpo").scrollTop = 0; await carregarMaisSug(true).catch(() => {});
};

// Coleta diária: uma vez por dia (dia de Brasília) cada membro coleta a média arredondada dos preços dos itens ligados na loja (regra do admin)
function desenharColeta(g) {
  const box = $("sl-coleta"), r = slDados.regras, ligada = coletaLigada(r), media = mediaDaLoja(r); box.hidden = !ligada; if (!ligada) { box.replaceChildren(); return; }
  const tx = el("div", "sl-col-tx"), b = el("button", "lj-bt"); b.type = "button"; b.id = "sl-coletar"; tx.append(el("b", null, "Coleta diária"));
  if (media === null) { tx.append(el("small", null, "Ainda não há itens ligados na loja, então não há o que coletar.")); b.textContent = "Sem itens"; b.disabled = true; }
  else if (slDados.coletou) { tx.append(el("small", null, `Você já coletou hoje. Volte amanhã para coletar mais ${media} ${media === 1 ? "Selo" : "Selos"}.`)); b.textContent = "Coletado hoje ✓"; b.disabled = true; }
  else { tx.append(el("small", null, `Média dos preços dos itens ligados: ${media} ${media === 1 ? "Selo" : "Selos"} por dia.`)); b.append(seloIcone(16), ` Coletar ${media}`); b.onclick = () => coletarSelos(g).catch(() => msgSelos("Não foi possível coletar agora.")); }
  box.replaceChildren(tx, b);
}
async function coletarSelos(g) {
  const b = $("sl-coletar"); if (b) b.disabled = true; msgSelos("");
  const { data, error } = await sb.rpc("selo_coletar", { p_grupo: g.id });
  if (slGrupo !== g) return;
  if (error) { msgSelos(erroLoja(error)); await carregarSelos(g).catch(() => {}); return; }
  await carregarSelos(g).catch(() => {}); msgSelos(`Você coletou ${data} ${data === 1 ? "Selo" : "Selos"} ✓`);
}

// ---------- Loja de Selos ----------
// Vantagens que se compram com Selos (título, mensagem em destaque, silenciar). O servidor confere saldo e regras e faz valer o silêncio; aqui se mostra e se pede a compra.
const lojas = new Map(), lojaRegras = new Map(); // grupo -> estado da loja / regras (para os preços)
let filaMeta = Promise.resolve();
function emFila(fn) { const p = filaMeta.then(fn); filaMeta = p.catch(() => {}); return p; } // (quem grava o estado "g:<id>" do aparelho entra na fila: assim um não apaga o que o outro acabou de gravar)
function tituloDe(id) { const est = active?.grupo ? lojas.get(active.id) : null; return est ? tituloTexto(est.titulos.get(id)) : null; }
function autorEl(id) { const x = el("span", "autor", "@" + nomeDe(id)), t = tituloDe(id); if (t) x.append(el("span", "titulo-loja", t)); return x; }
function marcarDestaque(wrap, mid, remetente) {
  const est = active?.grupo ? lojas.get(active.id) : null, on = !!est && emDestaque(est, mid, remetente);
  wrap.classList.toggle("destaque-loja", on); const tem = wrap.querySelector(":scope > .selo-destaque");
  if (on && !tem) { const s = el("span", "selo-destaque"); s.setAttribute("aria-hidden", "true"); s.append(seloIcone(26)); wrap.append(s); } else if (!on && tem) tem.remove();
}
let silTimer = null;
function pintarSilencio() { // quem está silenciado continua lendo, mas o campo de escrever dá lugar a um aviso
  clearTimeout(silTimer); const f = $("send-form"), s = active?.grupo ? silenciadoAte(lojas.get(active.id), me.id) : null;
  f.classList.toggle("silenciado", !!s); $("silencio-aviso").hidden = !s;
  if (s) { $("silencio-aviso").textContent = `Você está silenciado neste grupo até ${horaFim(s.ate)}. Você continua vendo as mensagens.`; silTimer = setTimeout(pintarSilencio, Math.max(500, s.ate - Date.now() + 300)); }
}
function aplicarLojaNaTela(g) {
  if (active !== g) return;
  for (const a of $("messages").querySelectorAll(".msg:not(.mine) > .line .autor, .msg:not(.mine) .bubble > .autor")) {
    const w = a.closest(".msg"), t = tituloDe(w.dataset.de); a.replaceChildren("@" + nomeDe(w.dataset.de)); if (t) a.append(el("span", "titulo-loja", t));
  }
  for (const e of msgs.values()) if (e.content) marcarDestaque(e.wrap, e.content.mid, e.m.sender_id);
  pintarSilencio();
}
function avisoLoja(g, est, a) {
  const c = est.compras.find((x) => x.id === a.compra), nome = (id) => g.membros.get(id)?.username || perfis.get(id)?.username || "alguém";
  return { ...a, nome: nome(a.id), eu: a.id === me.id, ...(a.tipo === "loja_fundo" || a.tipo === "loja_playlist" ? { min: a.min } : {}), ...(a.alvo ? { alvoNome: nome(a.alvo), alvoEu: a.alvo === me.id, mesmo: a.alvo === a.id, min: a.tipo === "loja_efeito" ? a.min : c ? Math.round(c.silencio_s / 60) || undefined : undefined } : {}) };
}
async function atualizarLoja(g) {
  const { data, error } = await sb.rpc("selo_loja_estado", { p_grupo: g.id }); if (error || !grupos.has(g.id)) return null;
  const est = estadoDaLoja(data, Date.now()); lojas.set(g.id, est);
  await emFila(async () => { // os avisos de compras novas ficam na conversa (a primeira vez que este aparelho vê a loja só anota, sem avisar do passado)
    const k = "g:" + g.id, m = await metaGet(me.id, k).catch(() => null); if (!m || m.lojaVisto === est.ultimo) return;
    const novos = m.lojaVisto === undefined ? [] : avisosNovos(est, m.lojaVisto, me.id).map((a) => avisoLoja(g, est, a));
    m.lojaVisto = est.ultimo; m.avisos = [...(m.avisos || []), ...novos].slice(-60); await metaPut(me.id, k, m).catch(() => {});
    if (active === g && carregandoConversa !== g) { $("msgs-empty")?.remove(); for (const a of novos) addAviso(textoAviso(a)); }
  });
  await atualizarEfeitos(g, est).catch(() => {});
  if (active?.id === g.id) await atualizarFundo(g).catch(() => {}); // (o fundo só interessa para o grupo que está aberto; abrirGrupo também chama)
  aplicarLojaNaTela(g); if (slGrupo === g && slDados) desenharSelos();
  conferirSustos(g).catch(() => {});
  return est;
}
const EMOJI_LOJA = { titulo: "🏷️", destaque: "✨", silenciar: "🔇", jumpscare: "👻", efeito: "🔊", fundo: "🖼️", playlist: "🎧" };
function desenharLojaCartoes(g, meu) {
  $("sl-loja").replaceChildren(...ITENS.map((item) => {
    const preco = precoDaLoja(slDados.regras, item), c = el("div", "lj-cartao" + (preco == null ? " off" : "")), tx = el("div", "lj-tx"), b = el("button", "lj-bt"); c.dataset.item = item; b.type = "button";
    tx.append(el("b", null, INFO[item].nome), el("small", null, INFO[item].desc));
    const atual = item === "titulo" ? tituloTexto(lojas.get(g.id)?.titulos.get(me.id)) : null; if (atual) tx.append(el("small", "titulo-atual", "Seu título agora: " + atual));
    if (preco == null) { b.textContent = "Desligado pelo admin"; b.disabled = true; }
    else if (item === "fundo" && fundosPor.get(g.id)?.loja?.ate > Date.now()) { b.textContent = "Em uso até " + horaFim(fundosPor.get(g.id).loja.ate); b.disabled = true; }
    else if (item === "playlist" && active?.id === g.id && PL.s.sessao?.ate && PL.s.sessao.ate - PL.s.relogio.dif() > Date.now()) { b.textContent = "Em uso até " + horaFim(PL.s.sessao.ate - PL.s.relogio.dif()); b.disabled = true; }
    else if (item === "destaque") { b.append(seloIcone(16), ` ${preco} · Como usar`); b.onclick = () => choose("Mensagem em destaque", `Custa ${preco} ${preco === 1 ? "Selo" : "Selos"} por mensagem. Segure uma mensagem sua no grupo e toque em “Destacar…”: ela ganha borda e selo dourados para todos.`, [{ label: "Entendi", value: 1 }]); }
    else if (meu < preco) { b.append(seloIcone(16), ` ${preco} · faltam ${preco - meu}`); b.disabled = true; }
    else { b.append(seloIcone(16), item === "efeito" || item === "fundo" || item === "playlist" ? ` Comprar · a partir de ${preco}` : ` Comprar por ${preco}`); b.onclick = () => abrirCompra(g, item).catch(() => {}); }
    c.append(el("span", "lj-ic", EMOJI_LOJA[item]), tx); tx.append(b); return c;
  }));
}
let lf = null;
async function dadosLoja(g) {
  const [s, r] = await Promise.all([sb.rpc("selo_saldo", { p_grupo: g.id }), sb.rpc("selo_regras_ver", { p_grupo: g.id })]); if (s.error || r.error) throw s.error || r.error;
  const regras = limpaRegras(r.data?.[0]?.regras); lojaRegras.set(g.id, regras);
  return { regras, saldo: (s.data || []).map(saldoLimpo).find((x) => x.id === me.id)?.saldo || 0 };
}
async function abrirCompra(g, item, { detalhe = null } = {}) {
  const dlg = $("loja-folha"); lf = { g, item, sel: detalhe, pronto: false, busy: false, preco: 0, saldo: 0 }; dlg.classList.toggle("efeito", item === "efeito");
  $("lf-titulo").textContent = INFO[item].nome; $("lf-ctx").textContent = INFO[item].desc; $("lf-msg").textContent = ""; $("lf-corpo").replaceChildren(); $("lf-resumo").hidden = true; $("lf-ok").disabled = true; $("lf-ok").textContent = "Comprar";
  if (!dlg.open) dlg.showModal();
  let d; try { d = await dadosLoja(g); await atualizarLoja(g); } catch { if (lf?.g === g) $("lf-msg").textContent = "Não foi possível abrir a loja agora."; return; }
  if (lf?.g !== g || lf.item !== item) return;
  const preco = precoDaLoja(d.regras, item); if (preco == null) { $("lf-msg").textContent = "O admin desligou esta vantagem."; return; }
  Object.assign(lf, { preco, saldo: d.saldo, pronto: true, regras: d.regras }); if (item === "jumpscare") lf.sel = true; if (item === "efeito") Object.assign(lf, { alvo: null, passos: 1, dur: 1, inicio: 0, fonte: null, montado: false }); if (item === "fundo") Object.assign(lf, { passos: 1, foto: null, montado: false }); if (item === "playlist") Object.assign(lf, { passos: 1, lista: PL.pre || null, montado: false }); PL.pre = null; desenharCompra();
}
function desenharCompra() {
  if (!lf?.pronto) return; const { g, item, saldo } = lf, est = lojas.get(g.id), corpo = $("lf-corpo"), preco = item === "efeito" ? precoEfeito(lf.regras, lf.passos) : item === "fundo" ? precoFundo(lf.regras, lf.passos) : item === "playlist" ? precoPlaylist(lf.regras, lf.passos) : lf.preco; lf.preco = preco;
  if (item === "titulo") {
    const atual = est?.titulos.get(me.id), grade = el("div", "lf-titulos");
    for (const [id, nome] of TITULOS_LOJA) { const b = el("button", id === atual ? "atual" : null, nome); b.type = "button"; b.dataset.t = id; b.setAttribute("aria-pressed", String(lf.sel === id)); b.disabled = id === atual; b.onclick = () => { lf.sel = id; desenharCompra(); }; grade.append(b); }
    corpo.replaceChildren(grade);
  } else if (item === "silenciar") {
    corpo.replaceChildren(...[...g.membros.values()].filter((p) => p.id !== me.id).sort((a, b) => a.username.localeCompare(b.username)).map((p) => {
      const s = silenciadoAte(est, p.id), b = el("button", "lf-pessoa"), av = el("span", "avatar"), nm = el("span", "nm", "@" + p.username); b.type = "button"; b.dataset.id = p.id; pintarAvatar(av, p, false);
      b.setAttribute("aria-pressed", String(lf.sel === p.id)); b.disabled = !!s; b.append(av, nm); if (s) b.append(el("small", null, "silenciado até " + horaFim(s.ate)));
      b.onclick = () => { lf.sel = p.id; desenharCompra(); }; return b;
    }));
  } else if (item === "playlist") { if (!PL.lida) { corpo.replaceChildren(el("p", "t", "Carregando suas playlists…")); plLer().catch(() => {}).then(() => { if (lf?.item === "playlist") { lf.montado = false; desenharCompra(); } }); lf.sel = false; } else { if (!lf.montado) { montarPlaylistCompra(corpo); lf.montado = true; } atualizarCamposPlaylist(); lf.sel = !!plAcha(lf.lista)?.faixas.length; }
  } else if (item === "fundo") { if (!lf.montado) { montarFundo(corpo); lf.montado = true; } atualizarCamposFundo(); lf.sel = !!lf.foto;
  } else if (item === "efeito") { if (!lf.montado) { montarEfeito(corpo); lf.montado = true; } atualizarCamposEfeito(); lf.sel = !!(lf.alvo && lf.fonte);
  } else if (item === "destaque") corpo.replaceChildren(el("p", "t", "Esta mensagem vai ganhar borda e selo dourados para todo o grupo."));
  else corpo.replaceChildren(el("p", "t", "O app vai sortear um jumpscare da lista do admin e todos os outros membros levam o mesmo susto. Você não vê qual é, e só descobrem que foi você depois do susto."));
  $("lf-resumo").hidden = false; $("lf-preco").textContent = `${preco} ${preco === 1 ? "Selo" : "Selos"}`; $("lf-depois").textContent = `${saldo} → ${saldo - preco}`;
  const falta = saldo < preco; if (falta) $("lf-msg").textContent = `Faltam ${preco - saldo} ${preco - saldo === 1 ? "Selo" : "Selos"}.`; else if ($("lf-msg").textContent.startsWith("Faltam")) $("lf-msg").textContent = "";
  $("lf-ok").textContent = `Comprar por ${preco}`; $("lf-ok").disabled = lf.busy || falta || !lf.sel;
}

// ----- Efeito sonoro (item da loja): um som de 1 ou 2 s que toca para todo o grupo a cada mensagem de um membro, enquanto durar -----
const efeitosPor = new Map(), efeitoSom = new Map(), efeitoTocado = new Set(); // grupo -> efeitos ativos; compra -> URL do som; mensagens que já tocaram
async function atualizarEfeitos(g, est) { // só pergunta ao servidor se houve compra de efeito na última hora (a duração máxima): quase sempre não há nada
  const recente = est.agora !== null && est.compras.some((c) => c.item === "efeito" && est.agora - c.t < 61 * 60000);
  if (!recente) { efeitosPor.set(g.id, []); return; }
  const { data, error } = await sb.rpc("selo_efeitos_ativos", { p_grupo: g.id }); if (error) return;
  const lista = limpaEfeitos(data, g.id); efeitosPor.set(g.id, lista); for (const e of lista) urlDoEfeito(g, e); // (o som já fica baixado, para tocar na hora)
}
const urlDoEfeito = (g, e) => { if (!efeitoSom.has(e.compra)) efeitoSom.set(e.compra, baixarSusto(g, e.arquivo).catch(() => null)); return efeitoSom.get(e.compra); };
function tocarEfeitoDaMensagem(g, quem, m) {
  if (efeitoTocado.has(m.id) || document.hidden || !mensagemRecente(m.created_at)) return;
  const e = efeitoAtivoDe(efeitosPor.get(g.id), quem, Date.parse(m.created_at)); if (!e) return;
  efeitoTocado.add(m.id); if (efeitoTocado.size > 500) efeitoTocado.delete(efeitoTocado.values().next().value);
  urlDoEfeito(g, e).then((url) => { if (url) { const a = new Audio(url); a.volume = 1; a.play().catch(() => {}); } });
}
const tempoDe = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0").replace(".", ",")}`;
function montarEfeito(corpo) { // folha de compra do efeito: 1) para quem 2) qual som (arquivo + trecho) 3) por quanto tempo
  const g = lf.g, ui = lf.ui = {}, sec = (t) => el("h4", "lf-sec", t), pessoas = el("div", "lf-pessoas");
  for (const p of [...g.membros.values()].sort((a, b) => (a.id === me.id ? -1 : b.id === me.id ? 1 : a.username.localeCompare(b.username)))) {
    const ativo = efeitoAtivoDe(efeitosPor.get(g.id), p.id, Date.now()), b = el("button", "lf-pessoa"), av = el("span", "avatar"); b.type = "button"; b.dataset.id = p.id; pintarAvatar(av, p, false);
    b.append(av, el("span", "nm", "@" + p.username + (p.id === me.id ? " (você)" : ""))); b.setAttribute("aria-pressed", "false"); if (ativo) { b.disabled = true; b.append(el("small", null, "tem efeito até " + horaFim(ativo.ate))); }
    b.onclick = () => { lf.alvo = p.id; for (const x of pessoas.children) x.setAttribute("aria-pressed", String(x.dataset.id === p.id)); desenharCompra(); }; pessoas.append(b);
  }
  const arq = el("input"); arq.type = "file"; arq.hidden = true; arq.accept = "audio/*,video/mp4,video/quicktime,.mp3,.m4a,.wav,.mp4,.mov"; arq.id = "lf-arq";
  const escolher = el("button", "lf-arq-bt", "Escolher áudio ou vídeo"); escolher.type = "button"; escolher.id = "lf-escolher"; escolher.onclick = () => arq.click();
  ui.info = el("p", "lf-info", "MP3, M4A, WAV ou um vídeo MP4 (usa só o som)."); ui.trecho = el("div", "lf-trecho"); ui.trecho.hidden = true;
  const curto = el("div", "lf-dur"); for (const d of [1, 2]) { const b = el("button", null, d + " segundo" + (d > 1 ? "s" : "")); b.type = "button"; b.dataset.d = String(d); b.onclick = () => { lf.dur = d; lf.inicio = Math.min(lf.inicio, Math.max(0, lf.fonte.duracao - d)); desenharCompra(); }; curto.append(b); } ui.curto = curto;
  ui.inicio = el("input"); ui.inicio.type = "range"; ui.inicio.id = "lf-inicio"; ui.inicio.min = "0"; ui.inicio.step = "0.05"; ui.inicio.setAttribute("aria-label", "Onde o trecho começa"); ui.inicio.oninput = () => { lf.inicio = Number(ui.inicio.value); atualizarCamposEfeito(); };
  ui.inicioTxt = el("span", "lf-mono"); ui.ouvir = el("button", "lf-ouvir", "▶ Ouvir o trecho"); ui.ouvir.type = "button"; ui.ouvir.id = "lf-ouvir";
  ui.ouvir.onclick = () => { const w = pcm16ParaWav(trechoPcm(lf.fonte.canais, lf.fonte.taxa, lf.inicio, lf.dur), lf.fonte.taxa), u = URL.createObjectURL(new Blob([w], { type: "audio/wav" })), a = new Audio(u); a.onended = () => URL.revokeObjectURL(u); a.play().catch(() => {}); };
  ui.trecho.append(curto, ui.inicio, ui.inicioTxt, ui.ouvir);
  arq.onchange = async () => {
    const f = arq.files[0]; arq.value = ""; if (!f || !lf || lf.item !== "efeito") return; const g2 = lf.g;
    if (f.size > 60 * 1048576) { ui.info.textContent = "Esse arquivo é grande demais (máximo 60 MB)."; return; }
    ui.info.textContent = "Abrindo o som…";
    try { const fonte = await decodificarAudio(await f.arrayBuffer()); if (!lf || lf.g !== g2) return; lf.fonte = { ...fonte, nome: f.name }; lf.inicio = 0; lf.dur = fonte.duracao >= 2 ? lf.dur : 1; ui.info.textContent = `${f.name} · ${tempoDe(fonte.duracao)}`; }
    catch (e) { if (lf) { lf.fonte = null; ui.info.textContent = String(e?.message || "Não consegui abrir esse arquivo."); } }
    desenharCompra();
  };
  ui.passos = el("input"); ui.passos.type = "range"; ui.passos.id = "lf-passos"; ui.passos.min = "1"; ui.passos.max = String(PASSOS_MAX); ui.passos.step = "1"; ui.passos.value = "1"; ui.passos.setAttribute("aria-label", "Por quanto tempo o efeito dura");
  ui.passos.oninput = () => { lf.passos = Number(ui.passos.value); desenharCompra(); }; ui.passosTxt = el("span", "lf-mono");
  corpo.replaceChildren(sec("1. Para quem"), pessoas, sec("2. Qual som"), escolher, arq, ui.info, ui.trecho, sec("3. Por quanto tempo"), ui.passos, ui.passosTxt);
}
function atualizarCamposEfeito() { // reflete o estado (arquivo, trecho, duração, preço) nos campos da folha
  const ui = lf.ui; if (!ui) return; const f = lf.fonte, min = minutosDoEfeito(lf.passos);
  ui.trecho.hidden = !f; if (f) { const max = Math.max(0, f.duracao - lf.dur); ui.inicio.max = String(max); ui.inicio.value = String(Math.min(lf.inicio, max)); lf.inicio = Number(ui.inicio.value); ui.inicioTxt.textContent = `Começa em ${tempoDe(lf.inicio)} · dura ${lf.dur} s`; for (const b of ui.curto.children) b.setAttribute("aria-pressed", String(Number(b.dataset.d) === lf.dur)); }
  ui.passosTxt.textContent = `${min} minutos · custa ${lf.preco} ${lf.preco === 1 ? "Selo" : "Selos"}`;
}
async function comprarEfeito() {
  const { g, alvo, passos, fonte, dur, inicio } = lf; if (!lf.pronto || lf.busy || !alvo || !fonte) return; lf.busy = true; $("lf-ok").disabled = true; $("lf-msg").textContent = "Enviando o som…";
  let arq; try { arq = await guardarSusto(g, pcm16ParaWav(trechoPcm(fonte.canais, fonte.taxa, inicio, dur), fonte.taxa), "audio/wav"); } catch { if (lf) { lf.busy = false; $("lf-msg").textContent = "Não foi possível enviar o som agora."; desenharCompra(); } return; }
  const { error } = await sb.rpc("selo_efeito_comprar", { p_grupo: g.id, p_alvo: alvo, p_passos: passos, p_arquivo: arq });
  if (error) { sb.storage.from("media").remove([arq.p]).catch(() => {}); }
  if (!lf || lf.g !== g) return;
  if (error) { lf.busy = false; const d = await dadosLoja(g).catch(() => null); await atualizarLoja(g).catch(() => {}); if (d && lf) lf.saldo = d.saldo; desenharCompra(); $("lf-msg").textContent = erroLoja(error); return; }
  $("loja-folha").close(); await atualizarLoja(g).catch(() => {}); avisarMudanca([...g.membros.values()]); if (slGrupo === g) carregarSelos(g).catch(() => {});
}
// ----- Foto de fundo do grupo: a do admin (permanente) e a da loja (por tempo; vale para todos e substitui a do admin enquanto durar) -----
const fundosPor = new Map(), fundoUrls = new Map(); let fundoTimer = null, fundoChave = ""; // grupo -> {loja, admin}; caminho -> URL local; chave da foto pintada agora (grupo|origem:caminho)
async function atualizarFundo(g) {
  const { data, error } = await sb.rpc("grupo_fundo_ver", { p_grupo: g.id }); if (error || !grupos.has(g.id)) return;
  fundosPor.set(g.id, limpaFundos(data, g.id, Date.now())); aplicarFundoGrupo(g); if ($("grupo-info").open && giGrupo?.id === g.id) desenharInfoGrupo(); if (slGrupo?.id === g.id && slDados) desenharSelos();
}
async function urlDoFundo(g, f) { // arquivo cifrado -> URL local (fica guardado neste aparelho, cifrado, para abrir na hora da próxima vez)
  if (fundoUrls.has(f.p)) return fundoUrls.get(f.p);
  let enc = await getBlob(me.id, f.p).catch(() => null);
  if (!enc) { const { data, error } = await sb.storage.from("media").download(f.p); if (error) return null; enc = new Uint8Array(await data.arrayBuffer()); if (enc.byteLength > 3 * 1048576) return null; putBlob(me.id, f.p, enc).catch(() => {}); }
  let bytes; try { bytes = await abrirFotoCifrada(g.gk, g.id, enc, f.iv); } catch { delBlob(me.id, f.p).catch(() => {}); return null; }
  const url = URL.createObjectURL(new Blob([bytes], { type: f.t })); fundoUrls.set(f.p, url); return url;
}
function aplicarFundoGrupo(g) { // pinta o fundo que vale agora e agenda a volta para o do admin quando o da loja acabar
  clearTimeout(fundoTimer); if (active?.id !== g.id || !g.gk) return;
  const ef = fundoEfetivo(fundosPor.get(g.id), Date.now()), chaveDe = (e) => (e ? `${g.id}|${e.origem}:${e.arquivo.p}` : ""), chave = chaveDe(ef);
  if (ef?.origem === "loja") fundoTimer = setTimeout(() => aplicarFundoGrupo(g), Math.max(300, ef.ate - Date.now() + 300));
  if (chave === fundoChave) return; // já está pintada
  if (!ef) { fundoChave = ""; setBg(null); return; }
  urlDoFundo(g, ef.arquivo).then((url) => { if (url && active?.id === g.id && chaveDe(fundoEfetivo(fundosPor.get(g.id), Date.now())) === chave) { setBg(url); fundoChave = chave; } }); // (se mudou enquanto baixava, a chamada mais nova cuida)
}
async function prepararFotoFundo(file) { // reduz e limpa a foto (sem metadados); no máximo 700 KB
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error("Escolha uma imagem (JPG, PNG ou WebP).");
  if (file.size > 20 * 1048576) throw new Error("Essa foto é grande demais (máximo 20 MB).");
  let img = await cleanImage(file, 1280); for (const lado of [960, 720, 520]) { if (img.bytes.length <= 700 * 1024) break; img = await cleanImage(file, lado); }
  if (img.bytes.length > 700 * 1024) throw new Error("Essa foto ficou pesada demais. Tente outra.");
  return img;
}
// Admin: fundo permanente, como uma configuração normal do grupo
$("gi-fundo").onclick = () => $("gi-fundo-file").click();
$("gi-fundo-file").onchange = async () => {
  const f = $("gi-fundo-file").files[0]; $("gi-fundo-file").value = ""; const g = giGrupo && grupos.get(giGrupo.id); if (!f || !g?.gk || !g.admin) return;
  msgGrupo("Enviando a foto de fundo…", true);
  try {
    const img = await prepararFotoFundo(f), velho = fundosPor.get(g.id)?.admin?.arquivo.p, arq = await guardarSusto(g, img.bytes, img.mime);
    const { error } = await sb.rpc("grupo_fundo", { p_grupo: g.id, p_fundo: arq }); if (error) { sb.storage.from("media").remove([arq.p]).catch(() => {}); throw error; }
    if (velho?.startsWith(me.id + "/")) sb.storage.from("media").remove([velho]).catch(() => {});
    await atualizarFundo(g); avisarMudanca([...g.membros.values()]); msgGrupo("Foto de fundo do grupo atualizada ✓", true);
  } catch (e) { msgGrupo(limitado(e) ? "Muitas tentativas seguidas. Espere um minuto." : String(e?.message || "Não foi possível trocar a foto de fundo. Tente de novo.")); }
};
$("gi-fundo-rm").onclick = async () => {
  const g = giGrupo && grupos.get(giGrupo.id), velho = g && fundosPor.get(g.id)?.admin?.arquivo.p; if (!g?.admin || !velho) return;
  const { error } = await sb.rpc("grupo_fundo", { p_grupo: g.id, p_fundo: null }); if (error) return msgGrupo(erroGrupo(error));
  if (velho.startsWith(me.id + "/")) sb.storage.from("media").remove([velho]).catch(() => {});
  await atualizarFundo(g); avisarMudanca([...g.membros.values()]); msgGrupo("Foto de fundo removida.", true);
};
// Loja: folha de compra da foto de fundo (1. qual foto  2. por quanto tempo)
function montarFundo(corpo) {
  const ui = lf.ui = {}, sec = (t) => el("h4", "lf-sec", t), arq = el("input"); arq.type = "file"; arq.hidden = true; arq.accept = "image/jpeg,image/png,image/webp"; arq.id = "lf-foto";
  const escolher = el("button", "lf-arq-bt", "Escolher foto"); escolher.type = "button"; escolher.id = "lf-escolher-foto"; escolher.onclick = () => arq.click();
  ui.info = el("p", "lf-info", "JPG, PNG ou WebP. A foto é reduzida e cifrada no seu aparelho."); ui.prev = el("img", "lf-prev"); ui.prev.alt = "Prévia da foto de fundo"; ui.prev.hidden = true; ui.prev.id = "lf-prev";
  arq.onchange = async () => {
    const f = arq.files[0]; arq.value = ""; if (!f || !lf || lf.item !== "fundo") return; const g2 = lf.g; ui.info.textContent = "Preparando a foto…";
    try { const img = await prepararFotoFundo(f); if (!lf || lf.g !== g2) return; if (lf.fotoUrl) URL.revokeObjectURL(lf.fotoUrl); lf.foto = img; lf.fotoUrl = URL.createObjectURL(new Blob([img.bytes], { type: img.mime })); ui.info.textContent = `${f.name} · ${Math.round(img.bytes.length / 1024)} KB`; }
    catch (e) { if (lf) { lf.foto = null; ui.info.textContent = String(e?.message || "Não consegui abrir essa foto."); } }
    desenharCompra();
  };
  ui.passos = el("input"); ui.passos.type = "range"; ui.passos.id = "lf-passos"; ui.passos.min = "1"; ui.passos.max = String(PASSOS_MAX); ui.passos.step = "1"; ui.passos.value = "1"; ui.passos.setAttribute("aria-label", "Por quanto tempo a foto fica de fundo");
  ui.passos.oninput = () => { lf.passos = Number(ui.passos.value); desenharCompra(); }; ui.passosTxt = el("span", "lf-mono");
  corpo.replaceChildren(sec("1. Qual foto"), escolher, arq, ui.info, ui.prev, sec("2. Por quanto tempo"), ui.passos, ui.passosTxt);
}
function atualizarCamposFundo() { const ui = lf.ui; if (!ui) return; ui.prev.hidden = !lf.foto; if (lf.foto) ui.prev.src = lf.fotoUrl; ui.passosTxt.textContent = `${minutosDoEfeito(lf.passos)} minutos · custa ${lf.preco} ${lf.preco === 1 ? "Selo" : "Selos"}`; }
async function comprarFundo() {
  const { g, passos, foto } = lf; if (!lf.pronto || lf.busy || !foto) return; lf.busy = true; $("lf-ok").disabled = true; $("lf-msg").textContent = "Enviando a foto…";
  let arq; try { arq = await guardarSusto(g, foto.bytes, foto.mime); } catch { if (lf) { lf.busy = false; $("lf-msg").textContent = "Não foi possível enviar a foto agora."; desenharCompra(); } return; }
  const { error } = await sb.rpc("selo_fundo_comprar", { p_grupo: g.id, p_passos: passos, p_arquivo: arq });
  if (error) sb.storage.from("media").remove([arq.p]).catch(() => {});
  if (!lf || lf.g !== g) return;
  if (error) { lf.busy = false; const d = await dadosLoja(g).catch(() => null); await atualizarLoja(g).catch(() => {}); await atualizarFundo(g).catch(() => {}); if (d && lf) lf.saldo = d.saldo; desenharCompra(); $("lf-msg").textContent = erroLoja(error); return; }
  if (lf.fotoUrl) URL.revokeObjectURL(lf.fotoUrl); $("loja-folha").close(); await atualizarLoja(g).catch(() => {}); await atualizarFundo(g).catch(() => {}); avisarMudanca([...g.membros.values()]); if (slGrupo === g) carregarSelos(g).catch(() => {});
}
// ----- Playlist (item da loja): a playlist escolhida toca para todo o grupo por um tempo; só quem comprou controla -----
function montarPlaylistCompra(corpo) {
  const ui = lf.ui = {}, sec = (t) => el("h4", "lf-sec", t), grade = el("div", "lf-pls"); ui.grade = grade;
  const com = PL.col.listas.filter((l) => l.faixas.length);
  if (!com.length) grade.append(el("p", "lf-info", "Você ainda não tem playlist com músicas. Crie uma em Playlists (menu da sua foto) e volte aqui."));
  for (const l of com) { const b = el("button", "lf-pl"); b.type = "button"; b.dataset.id = l.id; b.append(el("b", null, l.nome), el("small", null, `${l.faixas.length} ${l.faixas.length === 1 ? "música" : "músicas"}`)); b.onclick = () => { lf.lista = l.id; desenharCompra(); }; grade.append(b); }
  ui.passos = el("input"); ui.passos.type = "range"; ui.passos.id = "lf-passos"; ui.passos.min = "1"; ui.passos.max = String(PASSOS_MAX); ui.passos.step = "1"; ui.passos.value = String(lf.passos); ui.passos.setAttribute("aria-label", "Por quanto tempo a playlist toca");
  ui.passos.oninput = () => { lf.passos = Number(ui.passos.value); desenharCompra(); }; ui.passosTxt = el("span", "lf-mono"); ui.aviso = el("p", "lf-info", "As músicas ficam como estão agora: você não poderá pôr músicas novas nesta playlist enquanto ela estiver tocando no grupo.");
  corpo.replaceChildren(sec("1. Qual playlist"), grade, sec("2. Por quanto tempo"), ui.passos, ui.passosTxt, ui.aviso);
}
function atualizarCamposPlaylist() { const ui = lf.ui; if (!ui) return; for (const b of ui.grade.querySelectorAll("button.lf-pl")) b.setAttribute("aria-pressed", String(b.dataset.id === lf.lista)); ui.passosTxt.textContent = `${minutosDoEfeito(lf.passos)} minutos · custa ${lf.preco} ${lf.preco === 1 ? "Selo" : "Selos"}`; }
async function comprarPlaylist() {
  const { g, passos, lista } = lf, l = plAcha(lista); if (!lf.pronto || lf.busy || !l || !l.faixas.length) return; lf.busy = true; $("lf-ok").disabled = true; $("lf-msg").textContent = "Preparando…";
  try {
    const blob = await plCifrarG(g, { pl: l.id, nome: l.nome, faixas: l.faixas }), { error } = await sb.rpc("playlist_comprar", { p_grupo: g.id, p_passos: passos, p_faixas: blob, p_estado: PLM.estadoParaServidor(PLM.estadoInicial()) });
    if (!lf || lf.g !== g) return;
    if (error) { lf.busy = false; const d = await dadosLoja(g).catch(() => null); await atualizarLoja(g).catch(() => {}); if (d && lf) lf.saldo = d.saldo; desenharCompra(); $("lf-msg").textContent = erroLoja(error); return; }
    plMotor().destravar(); $("loja-folha").close(); PL.s.ouvindo = true; PL.s.bloqueado = false; PL.s.sessao = null; await atualizarLoja(g).catch(() => {}); avisarMudanca([...g.membros.values()]); if (slGrupo === g) carregarSelos(g).catch(() => {}); if (active === g) plPoll(); plCarregarMinhas().catch(() => {});
  } catch { if (lf) { lf.busy = false; $("lf-msg").textContent = "Não foi possível comprar agora."; desenharCompra(); } }
}
$("lf-cancelar").onclick = () => $("loja-folha").close();
$("loja-folha").addEventListener("close", () => { lf = null; });
$("lf-ok").onclick = async () => {
  if (!lf?.pronto || lf.busy || !lf.sel) return; if (lf.item === "efeito") return comprarEfeito(); if (lf.item === "fundo") return comprarFundo(); if (lf.item === "playlist") return comprarPlaylist(); const { g, item, sel } = lf; lf.busy = true; $("lf-ok").disabled = true; $("lf-msg").textContent = "";
  const { error } = await sb.rpc("selo_comprar", { p_grupo: g.id, p_item: item, p_alvo: item === "silenciar" ? sel : null, p_detalhe: item === "titulo" || item === "destaque" ? sel : null });
  if (!lf || lf.g !== g) return;
  if (error) { lf.busy = false; $("lf-msg").textContent = erroLoja(error); const d = await dadosLoja(g).catch(() => null); await atualizarLoja(g).catch(() => {}); if (d && lf) lf.saldo = d.saldo; desenharCompra(); $("lf-msg").textContent = erroLoja(error); return; }
  $("loja-folha").close(); await atualizarLoja(g).catch(() => {}); avisarMudanca([...g.membros.values()]); if (slGrupo === g) carregarSelos(g).catch(() => {});
};

// ---------- Jumpscare (item da loja) ----------
// Quem compra não escolhe: o servidor sorteia um da lista do admin. Cada outro membro leva o susto UMA vez: 3 a 10 s depois da compra se estava com o app aberto,
// ou 3 a 10 s depois de entrar no grupo se não estava. O aviso "@x comprou um jumpscare" só aparece para a pessoa depois do susto dela.
const susto = { itens: new Map(), fila: Promise.resolve() }; // compra -> { g, compra, de, jumpscare, vivo, timer, pronto, disparando }
function atrasoDoSusto() { try { const v = localStorage.getItem("lacre:susto"); if (v !== null && Number.isFinite(Number(v))) return Math.max(0, Number(v)); } catch {} return atrasoSusto(); } // (os testes encurtam)
function vivoMaxS() { try { const v = localStorage.getItem("lacre:susto_vivo"); if (v !== null && Number.isFinite(Number(v))) return Math.max(0, Number(v)); } catch {} return undefined; } // (os testes ajustam: a partir de quantos segundos de compra o susto espera a pessoa entrar no grupo)
async function conferirSustos(g) {
  const { data, error } = await sb.rpc("jumpscare_pendentes", { p_grupo: g.id }); if (error || !grupos.has(g.id)) return;
  for (const p of limpaPendentes(data, vivoMaxS())) if (!susto.itens.has(p.compra)) susto.itens.set(p.compra, { g, ...p, timer: null, pronto: null, disparando: false });
  armarSustos();
}
function armarSustos() { // "vivo": a compra acabou de acontecer, então conta a partir de agora; senão só conta quando a pessoa está dentro do grupo
  for (const it of susto.itens.values()) {
    if (it.timer || it.disparando || document.hidden || (!it.vivo && active?.id !== it.g.id)) continue;
    it.pronto ??= prepararSusto(it.g, it.jumpscare).catch(() => null);
    it.timer = setTimeout(() => dispararSusto(it), atrasoDoSusto());
  }
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) armarSustos(); });
function desarmarSustosDeFora() { for (const it of susto.itens.values()) if (!it.vivo && it.timer && active?.id !== it.g.id) { clearTimeout(it.timer); it.timer = null; } }
function dispararSusto(it) {
  it.timer = null; if (!susto.itens.has(it.compra) || it.disparando) return;
  if (document.hidden || (!it.vivo && active?.id !== it.g.id)) { it.vivo = false; return; } // não deu (tela escondida ou saiu do grupo): espera a pessoa entrar no grupo
  it.disparando = true; susto.fila = susto.fila.then(() => executarSusto(it)).catch(() => {});
}
async function executarSusto(it) {
  const { error } = await sb.rpc("jumpscare_visto", { p_compra: it.compra }); // marca ANTES de mostrar: o susto nunca se repete
  if (error) { it.disparando = false; it.vivo = false; return; }
  susto.itens.delete(it.compra);
  const prep = await it.pronto?.catch(() => null); if (prep?.img) await mostrarSusto(prep);
  for (const u of [prep?.img, prep?.som]) if (u) URL.revokeObjectURL(u);
  const g = it.g, a = { tipo: "loja_jumpscare", id: it.de, nome: g.membros.get(it.de)?.username || perfis.get(it.de)?.username || "alguém", eu: false, t: Date.now(), compra: it.compra };
  await emFila(async () => { const k = "g:" + g.id, m = await metaGet(me.id, k).catch(() => null); if (!m) return; m.avisos = [...(m.avisos || []), a].slice(-60); await metaPut(me.id, k, m).catch(() => {}); });
  if (active?.id === g.id && carregandoConversa !== g) { $("msgs-empty")?.remove(); addAviso(textoAviso(a)); }
}
function mostrarSusto(prep) {
  return new Promise((ok) => {
    const d = $("susto"), im = $("susto-img"); let aud = null, fim = false, tm = null;
    const fecha = () => { if (fim) return; fim = true; clearTimeout(tm); try { aud?.pause(); } catch {} im.removeAttribute("src"); if (d.open) d.close(); ok(); };
    im.src = prep.img; d.showModal(); try { navigator.vibrate?.([220, 90, 220]); } catch {}
    if (prep.som) { aud = new Audio(prep.som); aud.onended = () => setTimeout(fecha, 400); aud.play().catch(() => {}); }
    tm = setTimeout(fecha, aud ? 7000 : 3000); setTimeout(() => d.addEventListener("click", fecha, { once: true }), 1200); d.addEventListener("close", fecha, { once: true });
  });
}
async function baixarSusto(g, f) { // arquivo cifrado -> URL local
  const { data, error } = await sb.storage.from("media").download(f.p); if (error) return null;
  const enc = new Uint8Array(await data.arrayBuffer()); if (enc.byteLength > 3 * 1048576) return null;
  const bytes = await abrirFotoCifrada(g.gk, g.id, enc, f.iv).catch(() => null); return bytes ? URL.createObjectURL(new Blob([bytes], { type: f.t })) : null;
}
async function prepararSusto(g, id) {
  if (!g.gk) return null; const { data } = await sb.rpc("jumpscare_obter", { p_grupo: g.id, p_id: id }), r = data?.[0]; if (!r) return null;
  const img = limpaArquivoSusto(r.img, g.id, "image"), som = limpaArquivoSusto(r.som, g.id, "audio"); if (!img) return null;
  const [u, s] = await Promise.all([baixarSusto(g, img), som ? baixarSusto(g, som) : null]); return u ? { img: u, som: s } : null;
}
// Lista do admin (só ele vê): imagens + som opcionais, cifrados com a chave do grupo
let jsGrupo = null, jsPend = null; const jsThumbs = new Map();
const msgJs = (t, ok = false) => { $("js-msg").textContent = t; $("js-msg").classList.toggle("ok", ok); };
$("sr-jumpscares").onclick = () => { if (slGrupo?.admin) abrirJumpscares(slGrupo).catch(() => msgJs("Não foi possível abrir agora.")); };
async function abrirJumpscares(g) { jsGrupo = g; jsPend = null; msgJs(""); $("js-grade").replaceChildren(el("div", "js-vazio", "Carregando…")); $("js-lista").showModal(); await desenharJumpscares(g); }
async function desenharJumpscares(g) {
  const { data, error } = await sb.rpc("jumpscare_lista", { p_grupo: g.id }); if (jsGrupo !== g) return;
  if (error) { msgJs("Não foi possível carregar a lista."); return; }
  const itens = (data || []).map((x) => ({ id: x.id, img: limpaArquivoSusto(x.img, g.id, "image"), som: limpaArquivoSusto(x.som, g.id, "audio") })).filter((x) => x.img);
  $("js-add").disabled = itens.length >= MAX_JUMPSCARES;
  const cartoes = await Promise.all(itens.map(async (x) => {
    if (!jsThumbs.has(x.img.p)) jsThumbs.set(x.img.p, await baixarSusto(g, x.img).catch(() => null));
    const c = el("div", "js-item"), url = jsThumbs.get(x.img.p), b = el("button", "js-x", "×"); c.dataset.id = String(x.id); b.type = "button"; b.setAttribute("aria-label", "Apagar este jumpscare");
    if (url) { const im = el("img"); im.src = url; im.alt = "Jumpscare " + x.id; c.append(im); }
    if (x.som) c.append(el("span", "js-som", "🔊"));
    b.onclick = () => apagarJumpscare(g, x).catch(() => msgJs("Não foi possível apagar agora.")); c.append(b); return c;
  }));
  if (jsGrupo !== g) return; $("js-grade").replaceChildren(...(cartoes.length ? cartoes : [el("div", "js-vazio", "Nenhum jumpscare ainda.")]));
}
async function apagarJumpscare(g, x) {
  if (await choose("Apagar este jumpscare?", "Ele sai do sorteio. Compras já feitas que o sorteiaram ficam sem susto.", [{ label: "Apagar", value: "sim", cls: "danger" }, { label: "Cancelar", value: "nao" }]) !== "sim") return;
  const { error } = await sb.rpc("jumpscare_apagar", { p_grupo: g.id, p_id: x.id }); if (error) return msgJs("Não foi possível apagar agora.");
  const velhos = [x.img.p, x.som?.p].filter((p) => p?.startsWith(me.id + "/")); if (velhos.length) sb.storage.from("media").remove(velhos).catch(() => {});
  jsThumbs.delete(x.img.p); await desenharJumpscares(g);
}
$("js-lista").addEventListener("close", () => { jsGrupo = null; jsPend = null; });
$("js-add").onclick = () => { if (!jsGrupo || $("js-add").disabled) return; msgJs(""); $("js-img").click(); };
async function guardarSusto(g, bytes, tipo) { // cifra com a chave do grupo e envia para a pasta do grupo
  const { data, iv } = await cifrarFoto(g.gk, g.id, bytes), p = `${me.id}/${g.id}/${crypto.randomUUID()}`;
  const up = await sb.storage.from("media").upload(p, new Blob([data], { type: "application/octet-stream" }), { contentType: "application/octet-stream" }); if (up.error) throw up.error;
  return { p, iv, t: tipo };
}
async function concluirJumpscare(g, img, som, nota = "") {
  msgJs("Enviando…", true); const enviados = [];
  try {
    const a = await guardarSusto(g, img.bytes, img.mime); enviados.push(a.p); const s = som ? await guardarSusto(g, som.bytes, som.mime) : null; if (s) enviados.push(s.p);
    const { error } = await sb.rpc("jumpscare_novo", { p_grupo: g.id, p_img: a, p_som: s }); if (error) throw error;
    msgJs("Jumpscare adicionado ✓" + (nota ? " " + nota : ""), true); await desenharJumpscares(g);
  } catch (e) { if (enviados.length) sb.storage.from("media").remove(enviados).catch(() => {}); msgJs(erroLoja(e)); }
}
$("js-img").onchange = async () => {
  const f = $("js-img").files[0]; $("js-img").value = ""; const g = jsGrupo; if (!f || !g?.gk) return;
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return msgJs("Escolha uma imagem (JPG, PNG ou WebP).");
  if (f.size > 20 * 1048576) return msgJs("Essa imagem é grande demais (máximo 20 MB).");
  try {
    let img = await cleanImage(f, 1280); for (const lado of [960, 720, 520]) { if (img.bytes.length <= 700 * 1024) break; img = await cleanImage(f, lado); }
    if (img.bytes.length > 700 * 1024) return msgJs("Essa imagem ficou pesada demais. Tente outra.");
    jsPend = { g, img };
    const r = await choose("Som do jumpscare", "Quer juntar um som curto (até 12 segundos)?", [{ label: "Escolher um som", value: "som" }, { label: "Adicionar sem som", value: "nao" }, { label: "Cancelar", value: "cancela" }]);
    if (!jsPend || jsGrupo !== g) return;
    if (r === "som") { msgJs("Escolha o som: MP3, M4A, WAV ou um vídeo MP4 (uso só o som dele)."); $("js-som").click(); }
    else if (r === "nao") { jsPend = null; await concluirJumpscare(g, img, null); } else jsPend = null;
  } catch (e) { msgJs(String(e?.message || "Não foi possível preparar essa imagem.")); }
};
const duracaoDe = (bytes, mime) => new Promise((ok) => { const u = URL.createObjectURL(new Blob([bytes], { type: mime })), a = new Audio(); a.preload = "metadata"; a.onloadedmetadata = () => { URL.revokeObjectURL(u); ok(a.duration); }; a.onerror = () => { URL.revokeObjectURL(u); ok(NaN); }; a.src = u; });
$("js-som").onchange = async () => {
  const f = $("js-som").files[0]; $("js-som").value = ""; const pend = jsPend; if (!f || !pend || jsGrupo !== pend.g) return; jsPend = null;
  const video = f.type === "video/mp4" || f.type === "video/quicktime" || /\.(mp4|mov)$/i.test(f.name);
  if (video ? f.size > 60 * 1048576 : f.size > 700 * 1024) return msgJs(video ? "Esse vídeo é grande demais (máximo 60 MB)." : "Esse som é grande demais (máximo 700 KB, uns 12 segundos).");
  try {
    if (video) msgJs("Extraindo o som do vídeo…", true);
    const som = video ? await somDoVideo(await f.arrayBuffer()) : cleanAudio(await f.arrayBuffer()), dur = await duracaoDe(som.bytes, som.mime);
    if (!Number.isFinite(dur) || dur > 12.5) return msgJs(Number.isFinite(dur) ? "Esse som é longo demais (máximo 12 segundos)." : "Não consegui abrir esse som.");
    await concluirJumpscare(pend.g, pend.img, som, som.cortado ? "(o vídeo era mais longo: usei só os primeiros 12 segundos do som)" : "");
  } catch (e) { msgJs(String(e?.message || "Não foi possível usar esse som.")); }
};

// Editor das regras (só admin): cada regra é uma frase; os números são tocáveis e abrem a folha de edição
function pedirNumero({ titulo, contexto, valor, campo, selos }) {
  return new Promise((ok) => {
    const [min, max] = faixa(campo), inp = $("sn-valor"), dlg = $("selos-num"); let atual = valor, fim = false;
    const fecha = (v) => { if (fim) return; fim = true; ok(v); if (dlg.open) dlg.close(); };
    const pinta = () => { $("sn-menos").disabled = atual <= min; $("sn-mais").disabled = atual >= max; };
    $("sn-titulo").textContent = titulo; $("sn-ctx").textContent = contexto; inp.value = String(atual); $("sn-ico").replaceChildren(...(selos ? [seloIcone(30)] : []));
    $("sn-atalhos").replaceChildren(...[1, 5, 10, 50, 100, 999].filter((x) => x >= min && x <= max).map((x) => { const b = el("button", null, String(x)); b.type = "button"; b.onclick = () => { atual = x; inp.value = String(x); pinta(); }; return b; }));
    $("sn-menos").onclick = () => { atual = Math.max(min, atual - 1); inp.value = String(atual); pinta(); };
    $("sn-mais").onclick = () => { atual = Math.min(max, atual + 1); inp.value = String(atual); pinta(); };
    inp.oninput = () => { const v = ajustaCampo(campo, inp.value); if (v !== null) { atual = v; if (String(v) !== inp.value) inp.value = String(v); } pinta(); };
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); fecha(atual); } };
    $("sn-ok").onclick = () => fecha(atual);
    dlg.onclose = () => fecha(null); pinta(); dlg.showModal(); inp.focus(); inp.select();
  });
}
const TITULO_CAMPO = { extra: "Quantos Selos a cada 5 minutos a mais?", valor: "Quantos Selos?", min: "Quantas mensagens, no mínimo?", a_cada: "A cada quantas?", dias: "Quantos dias seguidos?" };
async function editarNumero(acao, p) {
  const r = srRascunho, marco = p.marco, ctx = fraseTexto(frase(acao, r, marco));
  const v = await pedirNumero({ titulo: TITULO_CAMPO[p.campo] || "Quanto?", contexto: ctx, valor: p.n, campo: p.campo, selos: p.tipo === "s" }); if (v === null || !srRascunho) return;
  if (acao === "sequencia") {
    const m = r.sequencia.marcos[marco]; if (!m) return;
    if (p.campo === "dias") { if (r.sequencia.marcos.some((x, i) => i !== marco && x.dias === v)) { $("sr-msg").textContent = "Já existe um marco com " + v + " dias."; return; } m.dias = v; r.sequencia.marcos.sort((a, b) => a.dias - b.dias); }
    else m.valor = v;
  } else r[acao][p.campo] = v;
  $("sr-msg").textContent = ""; desenharRegras();
}
function fraseEl(acao, partes) {
  const d = el("div", "sr-frase");
  for (const p of partes) {
    if (typeof p === "string") { d.append(p); continue; }
    const b = el("button", "sr-n " + p.tipo, String(p.n)); b.type = "button"; b.setAttribute("aria-label", "Mudar o número " + p.n); b.onclick = () => editarNumero(acao, p).catch(() => {}); d.append(b);
  }
  return d;
}
function interruptor(on, rotulo, fn) { const b = el("button", "sr-sw" + (on ? " on" : "")); b.type = "button"; b.setAttribute("role", "switch"); b.setAttribute("aria-checked", String(on)); b.setAttribute("aria-label", rotulo); b.onclick = fn; return b; }
function abrirRegras(g) {
  srAntes = limpaRegras(slDados.regras); srRascunho = limpaRegras(slDados.regras); $("sr-msg").textContent = ""; desenharRegras(); $("selos-regras").showModal();
}
function desenharRegras() {
  const r = srRascunho; if (!r) return;
  const cartao = (acao, titulo, desc, corpo) => {
    const c = el("div", "sr-card"), top = el("div", "sr-top"), tx = el("div"); tx.append(el("b", null, titulo), el("small", null, desc));
    top.append(tx, interruptor(r[acao].on, titulo, () => { r[acao].on = !r[acao].on; if (acao === "sequencia" && r[acao].on && !r.sequencia.marcos.length) r.sequencia.marcos.push(marcoNovo([])); desenharRegras(); }));
    c.append(top); if (r[acao].on) for (const x of corpo()) c.append(x); return c;
  };
  $("sr-cards").replaceChildren(...ACOES.map((acao) => cartao(acao, TITULOS[acao][0], TITULOS[acao][1], () => {
    if (acao !== "sequencia") return [fraseEl(acao, frase(acao, r))];
    const linhas = r.sequencia.marcos.map((_, i) => { const l = el("div", "sr-linha"), x = el("button", "sr-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Remover este marco"); x.onclick = () => { r.sequencia.marcos.splice(i, 1); desenharRegras(); }; l.append(fraseEl("sequencia", frase("sequencia", r, i)), x); return l; });
    const novo = marcoNovo(r.sequencia.marcos); if (novo) { const b = el("button", "sr-add", "+ Adicionar marco"); b.type = "button"; b.onclick = () => { r.sequencia.marcos.push(marcoNovo(r.sequencia.marcos)); r.sequencia.marcos.sort((a, b2) => a.dias - b2.dias); desenharRegras(); }; linhas.push(b); }
    return linhas;
  })));
  const teto = el("div", "sr-card"), top = el("div", "sr-top"), tx = el("div"); tx.append(el("b", null, "Limite de Selos por dia"), el("small", null, r.teto.on ? "Por pessoa, somando as regras do dia" : "Sem limite"));
  top.append(tx, interruptor(r.teto.on, "Limite de Selos por dia", () => { r.teto.on = !r.teto.on; desenharRegras(); })); teto.append(top); if (r.teto.on) teto.append(fraseEl("teto", frase("teto", r)));
  const media = mediaDaLoja(r), txtColeta = media === null ? "Ligue algum item na loja para ter o que coletar." : `Hoje cada membro coletaria ${media} ${media === 1 ? "Selo" : "Selos"} (média dos preços dos itens ligados, arredondada).`;
  $("sr-mais").replaceChildren(teto, cartao("coleta", TITULOS.coleta[0], TITULOS.coleta[1], () => [el("div", "sr-frase", "Uma vez por dia, cada membro pode coletar a média dos preços dos itens ligados na loja. " + txtColeta)]));
  $("sr-loja").replaceChildren(...LOJA.map((acao) => cartao(acao, TITULOS[acao][0], TITULOS[acao][1], () => [fraseEl(acao, frase(acao, r))])));
  const p = previa(r, 20); $("sr-previa").replaceChildren(...(p.total ? [seloIcone(18), " ", el("b", null, textoSelos(p.total)), " em um dia comum (20 mensagens enviadas)"] : ["Com estas regras, um dia comum (20 mensagens enviadas) não rende Selos."]));
  $("sr-salvar").disabled = igualRegras(r, srAntes);
}
$("sr-salvar").onclick = async () => {
  const g = slGrupo; if (!g || !srRascunho || $("sr-salvar").disabled) return; $("sr-salvar").disabled = true; $("sr-msg").textContent = "";
  const { error } = await sb.rpc("selo_regras_mudar", { p_grupo: g.id, p_regras: limpaRegras(srRascunho) });
  if (error) { $("sr-msg").textContent = erroRegras(error); $("sr-salvar").disabled = false; return; }
  $("selos-regras").close(); await atualizarGrupos(true).catch(() => {}); avisarMudanca([...g.membros.values()]); await carregarSelos(g).catch(() => {});
};
$("selos-regras").addEventListener("close", () => { srRascunho = null; srAntes = null; });
async function mudarCargo(g, p, sub) {
  msgGrupo("");
  const { error } = await sb.rpc("grupo_cargo", { p_grupo: g.id, p_user: p.id, p_sub: sub });
  if (error) { msgGrupo(erroGrupo(error)); atualizarGrupos(true).catch(() => {}); return; }
  await atualizarGrupos(true); avisarMudanca([...g.membros.values()]);
  msgGrupo(sub ? `@${p.username} agora é sub-admin: pode remover membros.` : `@${p.username} deixou de ser sub-admin.`, true);
}
// ----- foto do grupo (só o admin): recortada no centro, cifrada com a chave do grupo e enviada UMA vez -----
async function trocarFotoGrupo(g, blob) {
  const { data, iv } = await cifrarFoto(g.gk, g.id, new Uint8Array(await blob.arrayBuffer()));
  const path = `${me.id}/${g.id}/${crypto.randomUUID()}`, velho = g.foto?.p;
  const up = await sb.storage.from("media").upload(path, new Blob([data], { type: "application/octet-stream" }), { contentType: "application/octet-stream" }); if (up.error) throw up.error;
  const { error } = await sb.rpc("grupo_foto", { p_grupo: g.id, p_foto: { p: path, iv } });
  if (error) { sb.storage.from("media").remove([path]).catch(() => {}); throw error; }
  if (velho?.startsWith(me.id + "/")) sb.storage.from("media").remove([velho]).catch(() => {}); // (a foto antiga sai do servidor, se fui eu que a enviei)
}
$("gi-foto-btn").onclick = () => $("gi-file").click();
$("gi-file").onchange = async () => {
  const f = $("gi-file").files[0]; $("gi-file").value = ""; const g = giGrupo && grupos.get(giGrupo.id); if (!f || !g?.gk || !g.admin) return;
  if (!TIPOS_ENTRADA.test(f.type)) return msgGrupo("Escolha uma imagem (JPG, PNG ou WebP).");
  if (f.size > 20 * 1048576) return msgGrupo("Essa foto é grande demais (máximo 20 MB).");
  msgGrupo("Enviando a foto…", true);
  try {
    const bmp = await createImageBitmap(f), cv = el("canvas"); cv.width = cv.height = LADO; desenhar(cv.getContext("2d"), bmp, bmp.width, bmp.height, 1, 0.5, 0.5, LADO);
    const blob = await codificar(cv); if (!blob) throw new Error("grande");
    await trocarFotoGrupo(g, blob); await atualizarGrupos(true); avisarMudanca([...g.membros.values()]); msgGrupo("Foto do grupo atualizada ✓", true);
  } catch (e) { msgGrupo(limitado(e) ? "Muitas tentativas seguidas. Espere um minuto." : /so_admin/.test(e?.message || "") ? erroGrupo(e) : "Não foi possível trocar a foto. Tente de novo."); }
};
$("gi-foto-rm").onclick = async () => {
  const g = giGrupo && grupos.get(giGrupo.id); if (!g?.admin || !g.foto) return;
  const velho = g.foto.p, { error } = await sb.rpc("grupo_foto", { p_grupo: g.id, p_foto: null });
  if (error) return msgGrupo(erroGrupo(error));
  if (velho.startsWith(me.id + "/")) sb.storage.from("media").remove([velho]).catch(() => {});
  await atualizarGrupos(true); avisarMudanca([...g.membros.values()]); msgGrupo("Foto removida.", true);
};
$("grupo-btn").onclick = () => { if (active?.grupo) abrirInfoGrupo(active); };
// ----- minha cor neste grupo: folha com cores prontas (as de outras pessoas aparecem com a FOTO de quem usa) e, se todas estão em uso, a cor aleatória -----
let cfGrupo = null, cfSel = null;
const coresDeOutros = (g) => { const m = new Map(); for (const p of g.membros.values()) if (p.cor && p.id !== me.id) m.set(p.cor, p); return m; };
function abrirCor(g) { cfGrupo = g; cfSel = g.membros.get(me.id)?.cor ?? null; $("cf-msg").textContent = ""; desenharCor(); $("cor-folha").showModal(); }
function desenharCor() {
  const g = cfGrupo && grupos.get(cfGrupo.id); if (!g) { if ($("cor-folha").open) $("cor-folha").close(); return; }
  const outros = coresDeOutros(g), meu = g.membros.get(me.id)?.cor ?? null, naoTemLivre = primeiraLivre([...outros.keys(), ...(meu ? [meu] : [])]) === null;
  if (cfSel && outros.has(cfSel)) cfSel = meu; // a cor que eu ia pegar acabou de ser escolhida por outra pessoa
  $("cf-grade").replaceChildren(...PALETA.map((c) => {
    const b = el("button", "cf-sw"), dono = outros.get(c.id), st = estilosDaCor(c.id); b.type = "button"; b.style.setProperty("--c", st.claro.forte); b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(cfSel === c.id));
    if (cfSel === c.id) b.classList.add("sel");
    if (dono) { b.disabled = true; b.classList.add("ocup"); const av = el("span", "avatar mini"); pintarAvatar(av, dono); b.append(av); b.title = `${c.nome}: usada por @${dono.username}`; b.setAttribute("aria-label", `${c.nome}, usada por @${dono.username}`); }
    else { b.title = c.nome; b.setAttribute("aria-label", c.nome); b.onclick = () => { cfSel = c.id; $("cf-msg").textContent = ""; desenharCor(); }; }
    return b;
  }));
  if (cfSel && cfSel[0] === "#") { const b = el("button", "cf-sw alea sel"), st = estilosDaCor(cfSel); b.type = "button"; b.style.setProperty("--c", st.claro.forte); b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "true"); b.setAttribute("aria-label", "Cor aleatória escolhida"); b.title = "Cor aleatória"; $("cf-grade").append(b); }
  $("cf-cheio").hidden = !naoTemLivre; $("cf-alea").hidden = !naoTemLivre; $("cf-dica").hidden = naoTemLivre || !outros.size;
  const st = estilosDaCor(cfSel); pintarAvatar($("cf-ava"), me); $("cf-ava").style.setProperty("--c", st?.claro.forte || "var(--ink-2)"); $("cf-bub-n").textContent = "@" + me.username;
  for (const [v, k] of [["--mc-bg", "bg"], ["--mc-bd", "bd"], ["--mc-n", "nome"]]) { $("cf-bub").style.setProperty(v, st?.claro[k] || (k === "bg" ? "var(--card)" : k === "bd" ? "var(--line)" : "var(--ink-2)")); $("cf-bub").style.setProperty(v + "-e", st?.escuro[k] || (k === "bg" ? "var(--card)" : k === "bd" ? "var(--line)" : "var(--mut)")); }
  $("cf-salvar").disabled = !cfSel || cfSel === meu;
}
$("gi-cor").onclick = () => { const g = giGrupo && grupos.get(giGrupo.id); if (g) abrirCor(g); };
$("cf-alea").onclick = () => { const g = cfGrupo && grupos.get(cfGrupo.id); if (!g) return; cfSel = corMaisDiferente([...coresDeOutros(g).keys()]); $("cf-msg").textContent = ""; desenharCor(); }; // a mais diferente de todas as que os outros usam
$("cf-cancelar").onclick = () => $("cor-folha").close();
$("cf-salvar").onclick = async () => {
  const g = cfGrupo && grupos.get(cfGrupo.id); if (!g || !cfSel) return; const b = $("cf-salvar"); b.disabled = true;
  const { error } = await sb.rpc("grupo_cor", { p_grupo: g.id, p_cor: cfSel });
  if (error) { $("cf-msg").className = "pg-msg"; $("cf-msg").textContent = erroGrupo(error); await atualizarGrupos(true).catch(() => {}); return desenharCor(); }
  $("cor-folha").close(); await atualizarGrupos(true); avisarMudanca([...g.membros.values()]); msgGrupo("Cor atualizada ✓", true);
};
$("gi-add").onclick = () => { const g = giGrupo && grupos.get(giGrupo.id); if (g) abrirSeletor({ tipo: "add", g }); };
$("gi-renomear").onclick = async () => {
  const g = giGrupo && grupos.get(giGrupo.id); if (!g?.gk) return;
  let dica = `Até ${MAX_NOME} caracteres. Só quem está no grupo vê o nome: ele fica cifrado no servidor.`, novo;
  for (;;) { const v = await ask("Nome do grupo", dica, { texto: true, valor: g.nome, max: MAX_NOME }); if (v === null) return; novo = limpaNome(v); if (novo) break; dica = `Digite um nome de 1 a ${MAX_NOME} caracteres.`; }
  if (novo === g.nome) return;
  const { error } = await sb.rpc("grupo_renomear", { p_grupo: g.id, p_nome: await cifrarNome(g.gk, g.id, novo) });
  if (error) return msgGrupo(erroGrupo(error));
  await atualizarGrupos(true); avisarMudanca([...g.membros.values()]);
};
$("gi-sair").onclick = async () => {
  const g = giGrupo && grupos.get(giGrupo.id); if (!g) return;
  const unico = g.membros.size === 1, soEuAdmin = g.admin && [...g.membros.values()].filter((p) => p.admin).length === 1;
  const r = await choose("Sair do grupo?", `Você deixa de receber as mensagens de “${g.nome}”.` + (unico ? " Você é a última pessoa: o grupo será apagado." : soEuAdmin ? " Você é admin: quem está há mais tempo no grupo assume." : ""), [
    { label: "Sair do grupo", value: "sim", cls: "primary" }, { label: "Cancelar", value: "", cls: "ghost" }]);
  if (r !== "sim") return;
  const outros = [...g.membros.values()];
  const { error } = await sb.rpc("grupo_remover", { p_grupo: g.id, p_user: me.id });
  if (error) return msgGrupo(erroGrupo(error));
  g.saindo = true; if ($("grupo-info").open) $("grupo-info").close();
  avisarMudanca(outros); await atualizarGrupos(true);
};
// ----- escolher pessoas: para um grupo novo, ou para entrar num grupo que já existe -----
let gnModo = null; // { tipo: "novo" } | { tipo: "add", g }
const marcados = () => [...$("gn-lista").querySelectorAll(".marca:checked")].map((c) => contacts.get(c.value)).filter(Boolean);
function estadoSeletor() {
  const n = marcados().length, add = gnModo?.tipo === "add", vagas = add ? MAX_MEMBROS - gnModo.g.membros.size : MAX_MEMBROS - 1, demais = n > vagas;
  $("gn-criar").disabled = n < 1 || demais || (!add && !limpaNome($("gn-nome").value));
  $("gn-quem").textContent = (add ? "Quem entra" : "Quem participa") + (n ? ` · ${n} ${n === 1 ? "pessoa escolhida" : "pessoas escolhidas"}` : "");
  const m = $("gn-msg"); if (demais) { m.className = "pg-msg"; m.textContent = `Um grupo tem no máximo ${MAX_MEMBROS} pessoas.`; } else if (/no máximo/.test(m.textContent)) m.textContent = "";
}
function abrirSeletor(modo) {
  gnModo = modo; const add = modo.tipo === "add";
  $("gn-titulo").textContent = add ? "Adicionar pessoas" : "Novo grupo"; $("gn-nome-box").hidden = add; $("gn-nome").value = ""; $("gn-msg").textContent = "";
  $("gn-criar").textContent = add ? "Adicionar ao grupo" : "Criar grupo";
  const cand = [...contacts.values()].filter((p) => !add || !modo.g.membros.has(p.id)).sort((a, b) => a.username.localeCompare(b.username));
  $("gn-vazio").hidden = cand.length > 0; $("gn-quem").hidden = !cand.length; $("gn-criar").hidden = !cand.length;
  $("gn-vazio").textContent = add ? "Todas as pessoas com quem você conversa já estão neste grupo." : "Você ainda não conversa com ninguém. Chame um amigo primeiro; depois dá para montar um grupo com ele.";
  $("gn-lista").replaceChildren(...cand.map((p) => {
    const row = el("label", "linha pessoa"), av = el("span", "avatar"), tx = el("span", "tx"), cb = el("input", "marca");
    cb.type = "checkbox"; cb.value = p.id; cb.setAttribute("aria-label", "@" + p.username); cb.onchange = estadoSeletor;
    pintarAvatar(av, p); tx.append(el("b", null, "@" + p.username)); row.append(av, tx, cb); return row;
  }));
  estadoSeletor(); $("grupo-novo").showModal(); if (!add && cand.length) $("gn-nome").focus();
}
$("gn-nome").oninput = estadoSeletor;
$("gn-nome").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (!$("gn-criar").disabled) $("gn-criar").click(); } }); // (Enter não pode fechar a página)
$("gn-criar").onclick = async () => {
  const b = $("gn-criar"), pessoas = marcados(), modo = gnModo, m = $("gn-msg"); if (!pessoas.length || !modo) return;
  b.disabled = true; m.className = "pg-msg ok"; m.textContent = modo.tipo === "add" ? "Adicionando…" : "Criando o grupo…";
  try {
    if (modo.tipo === "add") { await adicionarAoGrupo(modo.g, pessoas); $("grupo-novo").close(); }
    else { const g = await criarGrupo(limpaNome($("gn-nome").value), pessoas); $("grupo-novo").close(); if (g) open(g); }
  } catch (e) { m.className = "pg-msg"; m.textContent = erroGrupo(e); estadoSeletor(); }
};
$("novo-grupo").onclick = () => { $("chamar").close(); abrirSeletor({ tipo: "novo" }); };

// ---------- Notificações (push) ----------
// O aviso é um toque sem texto: o servidor não vê nome nem conteúdo, e o navegador mostra "Você tem uma nova mensagem". Nada aparece com o Lacre aberto na tela.
{ const v = new URL(import.meta.url).searchParams.get("v"); const vs = document.getElementById("versao-site"); if (vs) vs.textContent = v ? "Versão do site: " + v : ""; } // (para saber qual versão está rodando, já que o navegador pode guardar a página por alguns minutos)
const FN_URL = SUPABASE_URL + "/functions/v1/notificar", FN_APARELHO = SUPABASE_URL + "/functions/v1/aparelho";
const suportaPush = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const b64uBytes = (t) => Uint8Array.from(atob(t.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(t.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const bytesB64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const flagNotif = () => "lacre:notif:" + me?.id;
let swReg = null;
async function registrarSW() { if (!("serviceWorker" in navigator)) return null; try { swReg ||= await navigator.serviceWorker.register("./sw.js"); await navigator.serviceWorker.ready; return swReg; } catch { return null; } }
async function inscricaoAtual() { const reg = await registrarSW(); return reg ? reg.pushManager.getSubscription() : null; }
async function salvarInscricao(sub) {
  const j = sub.toJSON(), { error } = await sb.rpc("registrar_push", { p_endpoint: j.endpoint, p_p256dh: j.keys?.p256dh, p_auth: j.keys?.auth });
  if (error) throw error;
}
const notifLigado = () => { try { return localStorage.getItem(flagNotif()) === "1" && suportaPush() && Notification.permission === "granted"; } catch { return false; } };
function desenharSino() {
  const on = notifLigado(), b = $("notif-btn"); b.setAttribute("aria-pressed", String(on));
  b.setAttribute("aria-label", on ? "Notificações: ligadas. Tocar para desligar" : "Notificações: desligadas. Tocar para ligar");
  $("notif-estado").textContent = on ? "ligadas" : "desligadas";
}
async function ligarNotificacoes() {
  if (!suportaPush()) {
    const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
    return note(iphone ? "No iPhone, as notificações só funcionam com o Lacre instalado na tela inicial: toque em Compartilhar e depois em “Adicionar à Tela de Início”, abra o Lacre por lá e ligue o sino de novo." : "Este navegador não tem notificações. Use o Chrome, o Edge ou o Firefox atualizado.");
  }
  if ((await Notification.requestPermission()) !== "granted") return note("As notificações estão bloqueadas para este site. Libere nas configurações do navegador (ícone do cadeado ao lado do endereço) e toque no sino de novo.");
  pedirProtecaoDados().catch(() => {}); // (com as notificações ligadas o navegador costuma aceitar proteger os dados do Lacre)
  const reg = await registrarSW(); if (!reg) throw new Error("sem service worker");
  const { chave } = await (await fetch(FN_URL)).json();
  let sub = await reg.pushManager.getSubscription();
  if (sub && sub.options?.applicationServerKey && bytesB64u(sub.options.applicationServerKey) !== chave) { await sub.unsubscribe(); sub = null; } // a chave do servidor mudou
  sub ||= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uBytes(chave) });
  await salvarInscricao(sub); try { localStorage.setItem(flagNotif(), "1"); } catch {}
}
async function desligarNotificacoes() {
  const sub = await inscricaoAtual();
  if (sub) { await sb.from("push_subscriptions").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe().catch(() => {}); }
  try { localStorage.removeItem(flagNotif()); } catch {}
}
async function removerRegistroPush() { try { const sub = await inscricaoAtual(); if (sub) await sb.from("push_subscriptions").delete().eq("endpoint", sub.endpoint); } catch {} }
$("notif-btn").onclick = async () => {
  const b = $("notif-btn"); b.disabled = true;
  try { if (notifLigado()) await desligarNotificacoes(); else await ligarNotificacoes(); }
  catch { note("Não consegui mudar as notificações agora. Tente de novo em instantes."); }
  finally { b.disabled = false; desenharSino(); }
};
async function sincronizarNotificacoes() { // ao entrar: se estava ligado neste aparelho, garante que ele está registrado para ESTA conta
  registrarSW(); desenharSino();
  try {
    if (!suportaPush() || localStorage.getItem(flagNotif()) !== "1") return;
    if (Notification.permission !== "granted") { localStorage.removeItem(flagNotif()); return desenharSino(); }
    const sub = await inscricaoAtual(); if (sub) await salvarInscricao(sub); else await ligarNotificacoes();
  } catch {}
  desenharSino();
}

// ---------- Anexos: limpa os metadados ANTES de qualquer coisa sair do aparelho ----------
const MAX_VIDEO_ENTRADA = 300 * 1048576, MAX_VIDEO = 45 * 1048576, MAX_AUDIO = 20 * 1048576, MAX_GRAVACAO = 300; // 300 s = 5 min
let pending = null; // anexo pronto (ou {busy:true} enquanto limpa)
let gravador = null; // gravação de áudio em andamento
const niceErr = (e, fallback) => (/^(Não|Vídeo|Áudio|Formato)/.test(e?.message || "") ? e.message : fallback);
function showPending(name, info, ok = false) {
  $("pending").hidden = false; $("pending-name").textContent = name;
  const i = $("pending-info"); i.textContent = info; i.className = ok ? "ok" : "";
  atualizaBotao();
}
function clearPending(keepUrl) {
  if (gravador) cancelarGravacao(); // descartar o anexo também descarta uma gravação em andamento
  if (pending?.url && !keepUrl) URL.revokeObjectURL(pending.url);
  if (tocando) { tocando.pause(); tocando = null; }
  pending = null; atualizaBotao(); $("pending").hidden = true; $("pending-thumb").replaceChildren(); $("pending-thumb").classList.remove("gravando");
  $("pending-extra").replaceChildren();
}
// Campo de mensagem: <div contenteditable> (sem a barra de senhas/cartões/endereços do teclado do Android). Enter envia; sem quebra de linha.
const MAX_TEXTO = 4000;
const lerTexto = () => $("text").textContent.replace(/\u00a0/g, " ").replace(/\n/g, " ");
const limparTexto = () => { $("text").replaceChildren(); atualizaBotao(); };
{
  const t = $("text");
  if (t.contentEditable !== "plaintext-only") { // Firefox antigo: editável comum, colando só texto puro
    t.contentEditable = "true"; t.addEventListener("paste", (e) => { e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain").replace(/\r?\n/g, " ")); });
  }
  t.addEventListener("input", digitandoAviso);
  t.addEventListener("beforeinput", (e) => {
    if (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak") { e.preventDefault(); $("send-form").requestSubmit(); return; } // Enter / "Ir" do teclado envia
    if (e.inputType.startsWith("insert") && e.data && t.textContent.length + e.data.length > MAX_TEXTO) e.preventDefault();
  });
  t.addEventListener("input", () => {
    if (t.textContent === "" || t.textContent === "\n") t.replaceChildren(); // deixa o :empty (texto de exemplo) funcionar
    if (t.textContent.length > MAX_TEXTO) { t.textContent = t.textContent.slice(0, MAX_TEXTO); const r = document.createRange(); r.selectNodeContents(t); r.collapse(false); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
  });
  t.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); $("send-form").requestSubmit(); } });
  // tocar em Enviar não pode tirar o foco do campo: foco perdido = teclado do celular some e volta
  const enviar = $("send-form").querySelector(".primary");
  for (const ev of ["pointerdown", "mousedown"]) enviar.addEventListener(ev, (e) => e.preventDefault());
}
$("pending-x").onclick = () => clearPending();
// ----- citar alguém do grupo: ao digitar "@" aparece a lista de participantes; vai filtrando conforme se digita -----
let mencSel = 0, mencItens = [];
function tokenAtual() { // o "@..." logo antes do cursor, dentro do campo de mensagem
  const sel = getSelection(); if (!sel?.isCollapsed || sel.anchorNode?.nodeType !== 3 || !$("text").contains(sel.anchorNode)) return null;
  const tk = tokenMencao(sel.anchorNode.data.slice(0, sel.anchorOffset)); return tk && { ...tk, no: sel.anchorNode, fim: sel.anchorOffset };
}
function fecharMencoes() { $("mencoes").hidden = true; mencItens = []; $("text").removeAttribute("aria-activedescendant"); }
function inserirMencao(nome) {
  const tk = tokenAtual(); if (!tk) return fecharMencoes();
  const r = document.createRange(); r.setStart(tk.no, tk.inicio); r.setEnd(tk.no, tk.fim); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  document.execCommand("insertText", false, "@" + nome + " "); fecharMencoes(); $("text").focus();
}
function desenharMencoes() {
  const caixa = $("mencoes");
  caixa.replaceChildren(...mencItens.map((p, i) => {
    const b = el("button", "opcao" + (i === mencSel ? " sel" : "")), av = el("span", "avatar peq"); b.type = "button"; b.id = "menc-" + i; b.setAttribute("role", "option"); b.setAttribute("aria-selected", String(i === mencSel)); b.tabIndex = -1;
    pintarAvatar(av, p); b.append(av, el("b", null, "@" + p.username));
    for (const ev of ["pointerdown", "mousedown"]) b.addEventListener(ev, (e) => e.preventDefault()); // não tira o foco do campo (o teclado do celular não some)
    b.onclick = () => inserirMencao(p.username); return b;
  }));
  $("text").setAttribute("aria-activedescendant", "menc-" + mencSel);
}
function atualizarMencoes() {
  const g = active?.grupo ? active : null, tk = g && tokenAtual();
  if (!tk) return fecharMencoes();
  const itens = sugerirMembros([...g.membros.values()], tk.prefixo, me.id); if (!itens.length) return fecharMencoes();
  if (itens.map((p) => p.id).join() !== mencItens.map((p) => p.id).join()) mencSel = 0;
  mencItens = itens; desenharMencoes();
  const caixa = $("mencoes"); caixa.hidden = false; caixa.style.setProperty("--base", Math.max(0, innerHeight - $("send-form").getBoundingClientRect().top + 6) + "px"); // fica logo acima da barra de mensagem
}
{
  const t = $("text");
  t.addEventListener("input", atualizarMencoes); t.addEventListener("click", atualizarMencoes); t.addEventListener("blur", () => setTimeout(fecharMencoes, 120));
  t.addEventListener("keydown", (e) => { // (em fase de captura, antes do Enter que envia a mensagem)
    if ($("mencoes").hidden || !mencItens.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); e.stopImmediatePropagation(); mencSel = (mencSel + (e.key === "ArrowDown" ? 1 : -1) + mencItens.length) % mencItens.length; desenharMencoes(); }
    else if ((e.key === "Enter" || e.key === "Tab") && !e.isComposing) { e.preventDefault(); e.stopImmediatePropagation(); inserirMencao(mencItens[mencSel].username); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); fecharMencoes(); }
  }, true);
  t.addEventListener("beforeinput", (e) => { if (!$("mencoes").hidden && (e.inputType === "insertParagraph" || e.inputType === "insertLineBreak")) e.stopImmediatePropagation(); }, true);
}
// Bandeja do "+" (foto/vídeo e figurinha) e botão que alterna entre microfone e enviar
const bandeja = (abrir) => { $("tray").classList.toggle("on", abrir); $("mais").setAttribute("aria-expanded", String(abrir)); for (const b of $("tray").querySelectorAll("button")) b.tabIndex = abrir ? 0 : -1; };
$("mais").onclick = () => bandeja(!$("tray").classList.contains("on"));
$("attach").onclick = () => { bandeja(false); $("file").click(); };
document.addEventListener("click", (e) => { if ($("tray").classList.contains("on") && !e.target.closest("#tray, #mais")) bandeja(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("tray").classList.contains("on")) { bandeja(false); $("mais").focus(); } });
// campo vazio e nada anexado = microfone; texto ou anexo pronto = enviar (durante a gravação continua o microfone, que para a gravação)
function atualizaBotao() { $("acao").dataset.modo = lerTexto().trim() !== "" || pending || gravador?.travado ? "send" : "mic"; }
$("text").addEventListener("input", atualizaBotao);
$("file").onchange = async () => { const f = $("file").files[0]; $("file").value = ""; if (f) await prepare(f); };

async function prepare(f) {
  clearPending(); const token = (pending = { busy: true });
  showPending(f.name, "Removendo metadados…");
  try {
    let r;
    if (f.type.startsWith("image/")) {
      const c = await cleanImage(f); r = { kind: "image", bytes: c.bytes, mime: c.mime, w: c.w, h: c.h };
    } else if (/^audio\//.test(f.type) || /\.(mp3|m4a|wav)$/i.test(f.name)) {
      if (f.size > MAX_AUDIO) throw new Error("Áudio grande demais. O limite é de 20 MB.");
      const c = cleanAudio(await f.arrayBuffer()); r = { kind: "audio", bytes: c.bytes, mime: c.mime };
    } else if (/\.(mp4|m4v|mov)$/i.test(f.name) || /^video\/(mp4|quicktime)$/.test(f.type)) {
      const mov = f.type === "video/quicktime" || /\.mov$/i.test(f.name);
      let comp = null;
      if (suportaCompressao()) { // comprime no aparelho (720p, ~2 Mbps) antes de cifrar; se der qualquer problema, segue com o original
        if (f.size > MAX_VIDEO_ENTRADA) throw new Error("Vídeo grande demais. O limite é de 300 MB.");
        showPending(f.name, "Comprimindo vídeo… 0%");
        try { comp = await comprimirVideo(f, { cancelado: () => pending !== token, onProgresso: (p) => { if (pending === token) showPending(f.name, `Comprimindo vídeo… ${Math.round(p * 100)}%`); } }); }
        catch (e) { if (e?.cancelado) return; comp = null; }
        if (pending !== token) return;
      }
      if (comp) {
        if (comp.bytes.length > MAX_VIDEO) throw new Error("Vídeo longo demais: mesmo comprimido passa de 45 MB. Envie um trecho menor.");
        r = { kind: "video", bytes: comp.bytes, mime: "video/mp4", original: f.size };
      } else {
        if (f.size > MAX_VIDEO) throw new Error("Vídeo grande demais. O limite é de 45 MB.");
        r = { kind: "video", bytes: cleanVideo(await f.arrayBuffer()), mime: mov ? "video/quicktime" : "video/mp4" };
      }
    } else throw new Error("Formato não suportado. Envie foto (JPG, PNG, WebP) ou vídeo MP4/MOV.");
    if (pending !== token) return; // removido enquanto limpava
    r.url = URL.createObjectURL(new Blob([r.bytes], { type: r.mime })); pending = r;
    if (r.kind === "audio") {
      r.dur = await duracaoAudio(r.url);
      $("pending-thumb").replaceChildren(iconeMic()); $("pending-extra").replaceChildren(playerAudio(r.url, r.dur));
    } else {
      const t = r.kind === "image" ? el("img") : el("video"); t.src = r.url; if (r.kind === "video") { t.muted = true; t.preload = "metadata"; }
      $("pending-thumb").replaceChildren(t);
    }
    showPending(f.name, `${r.kind === "audio" && r.dur ? mmss(r.dur) + " · " : ""}${sizeLabel(r.bytes.length)}${r.original ? ` · comprimido de ${sizeLabel(r.original)}` : ""} · metadados removidos` + (f.type === "image/gif" ? " · GIF vira imagem parada" : ""), true);
  } catch (e) {
    if (pending === token) clearPending();
    note(niceErr(e, "Não foi possível preparar este arquivo."));
  }
}

// ---------- Gravar áudio (microfone) ----------
function iconeMic() {
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
  for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" })) svg.setAttribute(k, v);
  for (const d of ["M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z", "M19 11a7 7 0 0 1-14 0M12 18v3"]) { const p = document.createElementNS(ns, "path"); p.setAttribute("d", d); svg.append(p); }
  return svg;
}
function duracaoAudio(url) { // lê a duração do arquivo; 0 se o formato não informar
  return new Promise((res) => { const a = new Audio(); const fim = (n) => { clearTimeout(t); res(Number.isFinite(n) && n > 0 && n < 36000 ? Math.round(n) : 0); };
    const t = setTimeout(() => fim(0), 4000); a.preload = "metadata"; a.onloadedmetadata = () => fim(a.duration); a.onerror = () => fim(0); a.src = url; });
}
// AAC em MP4 toca em todo lugar (inclusive iPhone); WebM/Opus é a alternativa para Chrome e Firefox
const tipoGravacao = () => ["audio/mp4;codecs=mp4a.40.2", "audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find((t) => window.MediaRecorder?.isTypeSupported?.(t)) ?? "";
let pedindoMic = false; // evita duas gravações se tocarem duas vezes enquanto o navegador pergunta pela permissão
const LIMITE_TOQUE = 250, LIM_TRAVAR = 70, LIM_CANCELAR = 100; // ms: abaixo disso é toque sem querer (nem dá tempo de falar); px de arrasto para travar / cancelar
let preparando = false, travarAoIniciar = false; // preparando = dedo já no botão, esperando o navegador abrir o microfone (a tela já reage)
let hold = null; // gesto em andamento: { id, x0, y0, soltou, cancelando }
const vibra = (n = 12) => { try { navigator.vibrate?.(n); } catch {} };
// Atualiza a barra de gravação, o microfone e o cadeado conforme o estado: sem gravação / segurando / travado
function uiGravacao() {
  const g = gravador, f = $("send-form"), ativo = !!g || preparando;
  if (g) f.dataset.rec = g.travado ? "travado" : "segurando"; else if (preparando) f.dataset.rec = "segurando"; else delete f.dataset.rec;
  $("rec-bar").hidden = !ativo; $("lock-pill").hidden = !ativo || !!g?.travado;
  $("mic").classList.toggle("rec", ativo); $("mic").setAttribute("aria-label", ativo ? "Parar gravação e enviar" : "Gravar áudio: segure o botão");
  if (ativo) { $("rec-dica-txt").textContent = hold?.cancelando ? "Solte para cancelar" : "Deslize para cancelar"; $("rec-tempo").textContent = mmss(g ? (Date.now() - g.t0) / 1000 : 0); }
  atualizaBotao();
}
let toastT = 0;
function dicaGravar(t) { const e = $("rec-toast"); e.textContent = t; e.hidden = false; e.classList.remove("some"); clearTimeout(toastT); toastT = setTimeout(() => { e.classList.add("some"); toastT = setTimeout(() => (e.hidden = true), 300); }, 2200); }
function encerrar(g) { // solta o microfone e para os relógios (pode ser chamada mais de uma vez)
  clearInterval(g.timer); clearInterval(g.ondaT); g.stream.getTracks().forEach((t) => t.stop()); if (g.ac) { g.ac.close().catch(() => {}); g.ac = null; }
  if (gravador === g) { gravador = null; uiGravacao(); }
}
function iniciarOnda(g) { // ondas de voz ao vivo (só aparecem com a gravação travada)
  const box = $("rec-onda"); box.replaceChildren(...Array.from({ length: 26 }, () => el("i")));
  try {
    const ac = (g.ac = new (window.AudioContext || window.webkitAudioContext)()), an = ac.createAnalyser(); an.fftSize = 256; ac.createMediaStreamSource(g.stream).connect(an);
    const buf = new Uint8Array(an.fftSize), niveis = Array(26).fill(0.08);
    g.ondaT = setInterval(() => {
      an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) s += (v - 128) ** 2; niveis.push(Math.min(1, Math.sqrt(s / buf.length) / 40) * 0.92 + 0.08); niveis.shift();
      box.childNodes.forEach((b, i) => (b.style.height = Math.round(niveis[i] * 100) + "%"));
    }, 80);
  } catch { box.replaceChildren(); }
}
async function iniciarGravacao({ travado = false } = {}) {
  if (pedindoMic || gravador) return false;
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { note("Este navegador não grava áudio. Use o Chrome ou o Safari atualizado, ou anexe um arquivo de áudio."); return false; }
  clearPending(); pedindoMic = true;
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch { note("Não consegui usar o microfone. Permita o acesso ao microfone nas configurações do navegador e tente de novo."); return false; }
  finally { pedindoMic = false; }
  const tipo = tipoGravacao(), rec = new MediaRecorder(stream, tipo ? { mimeType: tipo, audioBitsPerSecond: 48000 } : { audioBitsPerSecond: 48000 });
  const g = (gravador = { rec, stream, chunks: [], t0: Date.now(), cancelado: false, travado, enviar: false, timer: 0, ondaT: 0, ac: null });
  rec.ondataavailable = (e) => { if (e.data?.size) g.chunks.push(e.data); };
  rec.onstop = () => finalizarGravacao(g);
  rec.start(1000); preparando = false; uiGravacao(); vibra(); iniciarOnda(g);
  g.timer = setInterval(() => { const s = (Date.now() - g.t0) / 1000; $("rec-tempo").textContent = mmss(s); if (s >= MAX_GRAVACAO) pararGravacao(true); }, 250);
  return true;
}
function pararGravacao(enviar = false) { if (gravador?.rec.state === "recording") { gravador.enviar = enviar; gravador.rec.stop(); } }
function cancelarGravacao() { const g = gravador; if (!g) return; g.cancelado = true; encerrar(g); try { g.rec.stop(); } catch {} }
async function finalizarGravacao(g) {
  encerrar(g);
  if (g.cancelado) return;
  const ms = Date.now() - g.t0, dur = Math.max(1, Math.round(ms / 1000)); // áudio de menos de 1 s aparece como 0:01
  if (!g.chunks.length || ms < 300) return note("A gravação ficou curta demais. Segure o botão enquanto fala.");
  try {
    const r = cleanAudio(await new Blob(g.chunks).arrayBuffer(), { gravado: true }); // metadados removidos antes de qualquer envio
    r.url = URL.createObjectURL(new Blob([r.bytes], { type: r.mime })); r.kind = "audio"; r.dur = dur; pending = r;
    showPending("Áudio gravado", `${mmss(dur)} · ${sizeLabel(r.bytes.length)} · metadados removidos`, true);
    if (g.enviar) $("send-form").requestSubmit(); // soltou o botão (ou tocou em enviar): manda na hora
  } catch (e) { clearPending(); note(niceErr(e, "Não foi possível preparar a gravação.")); }
}
// ----- gesto: segurar = gravar, soltar = enviar, arrastar para cima = travar, arrastar para o lado = cancelar -----
function moverGesto(e) {
  if (!hold || e.pointerId !== hold.id || (!gravador && !preparando) || gravador?.travado) return;
  const dx = Math.max(0, hold.x0 - e.clientX), dy = Math.max(0, hold.y0 - e.clientY), vertical = dy > dx, f = $("send-form");
  f.style.setProperty("--dx", "0px"); // o microfone só acompanha o dedo para cima (para o lado ele não desliza: não cobre o texto) f.style.setProperty("--dy", vertical ? -Math.min(dy, 110) + "px" : "0px");
  f.style.setProperty("--pt", String(vertical ? Math.min(1, dy / LIM_TRAVAR) : 0)); f.style.setProperty("--pc", String(vertical ? 0 : Math.min(1, dx / LIM_CANCELAR)));
  const cancelando = !vertical && dx >= LIM_CANCELAR;
  if (cancelando !== hold.cancelando) { hold.cancelando = cancelando; f.classList.toggle("cancelando", cancelando); $("rec-dica-txt").textContent = cancelando ? "Solte para cancelar" : "Deslize para cancelar"; if (cancelando) vibra(8); }
  if (vertical && dy >= LIM_TRAVAR) { if (gravador) gravador.travado = true; else travarAoIniciar = true; desfazGesto(); uiGravacao(); vibra(20); }
}
function desfazGesto() {
  removeEventListener("pointermove", moverGesto); removeEventListener("pointerup", fimGesto); removeEventListener("pointercancel", fimGesto);
  const f = $("send-form"); f.classList.remove("cancelando"); for (const v of ["--dx", "--dy", "--pt", "--pc"]) f.style.removeProperty(v);
  hold = null;
}
function soltar() {
  const g = gravador, cancelando = hold?.cancelando; desfazGesto();
  if (!g || g.travado) return;
  if (cancelando) return cancelarGravacao();
  if (Date.now() - g.t0 < LIMITE_TOQUE) { cancelarGravacao(); return dicaGravar("Segure o botão para gravar e solte para enviar."); }
  pararGravacao(true);
}
function fimGesto(e) {
  if (!hold || e.pointerId !== hold.id) return;
  if (e.type === "pointercancel") hold.cancelando = true; // o sistema tomou o toque: descarta
  hold.soltou = true; if (gravador) soltar();
}
const mic = $("mic");
mic.addEventListener("pointerdown", async (e) => {
  if (gravador || pedindoMic || preparando || (e.pointerType === "mouse" && e.button !== 0)) return;
  e.preventDefault();
  hold = { id: e.pointerId, x0: e.clientX, y0: e.clientY, soltou: false, cancelando: false, t: Date.now() };
  addEventListener("pointermove", moverGesto); addEventListener("pointerup", fimGesto); addEventListener("pointercancel", fimGesto);
  preparando = true; travarAoIniciar = false; uiGravacao(); // a tela já reage ao toque; o microfone abre em seguida
  const ok = await iniciarGravacao();
  preparando = false;
  if (!ok) { desfazGesto(); uiGravacao(); return; }
  if (travarAoIniciar) { travarAoIniciar = false; gravador.travado = true; uiGravacao(); }
  if (hold?.soltou) { const demorou = Date.now() - hold.t > 900; soltar(); if (demorou) dicaGravar("Microfone liberado. Agora segure o botão para gravar e solte para enviar."); } // o dedo já saiu enquanto o navegador pedia o microfone
});
mic.addEventListener("click", (e) => { if (e.detail !== 0) return; gravador ? pararGravacao(true) : iniciarGravacao({ travado: true }); }); // teclado/leitor de tela: liga e desliga (grava travado)
mic.addEventListener("contextmenu", (e) => e.preventDefault());
$("rec-lixo").onclick = () => cancelarGravacao();

// ---------- Figurinhas ----------
let figs = null;
const figurinhas = () => (figs && figs.uid === me.id ? figs : (figs = montarFigurinhas({ $, el, uid: me.id, note, choose, enviar: enviarFigurinha })));
const subidas = new Map(); // figurinha+amigo -> arquivo já enviado (reaproveita; economiza o limite de uploads por hora)
async function enviarFigurinha(st) {
  const peer = active; if (!peer) throw new Error("Abra uma conversa primeiro.");
  try {
    const k = st.id + "|" + peer.id; let up = subidas.get(k);
    if (!up) { const path = `${me.id}/${peer.id}/${crypto.randomUUID()}`, sealed = await uploadSealed(st.bytes, path); up = { path, key: sealed.key, iv: sealed.iv }; subidas.set(k, up); }
    const content = { v: 1, type: "media", kind: "sticker", ...up, mime: st.mime, w: st.w, h: st.h, size: st.bytes.length, anim: !!st.anim };
    if (replyTo) content.re = replyTo;
    const row = await enviar(peer, content);
    if (!mediaCache.has(up.path)) mediaCache.set(up.path, URL.createObjectURL(new Blob([st.bytes], { type: st.mime })));
    if (peer.grupo) tocarEfeitoDaMensagem(peer, me.id, row);
    if (active === peer) { $("msgs-empty")?.remove(); addMessage(row, content, { descer: true }); if (row.quem) { const en = msgs.get(row.id); if (en) { en.quem = row.quem; setReceipt(en); } } }
    cancelarResposta();
  } catch (e) { throw new Error(sendError(e, peer)); }
}
// Recupera figurinhas a partir do histórico deste aparelho: as que foram enviadas (ou também as recebidas) e ainda estão no servidor voltam para a lista
$("stk-recuperar").onclick = async () => {
  const r = await choose("Recuperar figurinhas das conversas", "O Lacre procura, no histórico guardado neste aparelho, as figurinhas que você enviou (ou também as que recebeu) e coloca de volta na sua lista, se elas ainda estiverem no servidor. As que foram apagadas para todos não voltam.", [
    { value: "minhas", label: "Só as que eu enviei", cls: "primary" }, { value: "todas", label: "As que enviei e as que recebi", cls: "ghost" }, { value: "", label: "Cancelar", cls: "ghost" }]);
  if (!r) return; const msg = $("stk-rec-msg"), mostra = (t) => { msg.hidden = !t; msg.textContent = t || ""; }, botao = $("stk-recuperar"); botao.disabled = true;
  try {
    const itens = await exportarHistorico(me.id), vistos = new Set(), lista = [];
    for (const { e } of itens) { const c = e?.content; if (c?.type !== "media" || c.kind !== "sticker" || typeof c.path !== "string" || vistos.has(c.path)) continue; const minha = !!e.mine || e.from === me.id; if (r === "minhas" && !minha) continue; vistos.add(c.path); lista.push({ c, minha }); }
    lista.sort((x, y) => y.minha - x.minha);
    if (!lista.length) { mostra(""); return note("Não achei figurinhas no histórico deste aparelho. Se o histórico se perdeu, importe antes o backup em Segurança → Importar histórico."); }
    const fig = figurinhas(); let novas = 0, repetidas = 0, falhas = 0, cheia = false;
    for (let i = 0; i < Math.min(lista.length, 400); i++) {
      mostra(`Procurando… ${i + 1} de ${Math.min(lista.length, 400)}`);
      try { const s = await fig.salvarRecebida(await bytesDaMidia(lista[i].c)); if (s === "ok") novas++; else if (s === "repetida") repetidas++; else if (s === "cheia") { cheia = true; break; } else falhas++; } catch { falhas++; }
    }
    mostra(""); await fig.abrir();
    note(`${novas ? `${novas} ${novas === 1 ? "figurinha voltou" : "figurinhas voltaram"} para a sua lista.` : "Nenhuma figurinha nova voltou."}${repetidas ? ` ${repetidas} já estavam na lista.` : ""}${falhas ? ` ${falhas} não deu para baixar (provavelmente apagadas do servidor).` : ""}${cheia ? " A lista ficou cheia (80)." : ""}`);
  } catch (e) { mostra(""); note("Não foi possível recuperar agora. Verifique a conexão e tente de novo."); } finally { botao.disabled = false; }
};
$("sticker").onclick = () => { bandeja(false); if (active) figurinhas().abrir(); };

async function uploadSealed(bytes, path) {
  const sealed = await sealBytes(bytes);
  const { error } = await sb.storage.from("media").upload(path, new Blob([sealed.data], { type: "application/octet-stream" }), { contentType: "application/octet-stream" });
  if (error) throw error;
  putBlob(me.id, path, sealed.data).catch(() => {}); // quem enviou também não precisa baixar de novo
  return sealed;
}

$("send-form").onsubmit = async (e) => {
  e.preventDefault();
  if (gravador) { if (gravador.travado) pararGravacao(true); return; } // gravação travada: enviar = parar e mandar
  const text = lerTexto().trim(), peer = active;
  if (!peer || (!text && !pending)) return;
  if (pending?.busy) return note("Aguarde um instante: ainda estou limpando os metadados do arquivo.");
  const btn = e.submitter ?? e.target.querySelector(".primary"); btn.disabled = true; const tinhaFoco = document.activeElement === $("text"); // (se o teclado estava fechado — áudio, figurinha — ele não sobe ao enviar)
  // o campo e a citação são liberados já no início: dá para digitar a próxima mensagem enquanto esta ainda está indo (se falhar, o texto volta)
  const resp = replyTo; limparTexto(); cancelarResposta(); digitandoParar();
  let content = null;
  try {
    let row;
    if (pending) {
      const p = pending; showPending($("pending-name").textContent, "Cifrando e enviando…");
      const path = `${me.id}/${peer.id}/${crypto.randomUUID()}`;
      const sealed = await uploadSealed(p.bytes, path);
      content = { v: 1, type: "media", kind: p.kind, path, key: sealed.key, iv: sealed.iv, mime: p.mime, w: p.w, h: p.h, dur: p.dur, size: p.bytes.length, caption: text };
      if (resp) content.re = resp;
      row = await enviar(peer, content);
      mediaCache.set(path, p.url); clearPending(true); // reaproveita a prévia local, sem baixar de novo
    } else { content = { type: "text", text }; if (resp) content.re = resp; row = await enviar(peer, content); }
    if (peer.grupo) tocarEfeitoDaMensagem(peer, me.id, row);
    if (active === peer) { $("msgs-empty")?.remove(); addMessage(row, content, { descer: true }); if (row.quem) { const en = msgs.get(row.id); if (en) { en.quem = row.quem; setReceipt(en); } } }
    btn.classList.add("voou"); setTimeout(() => btn.classList.remove("voou"), 650);
  } catch (e) {
    console.warn("envio:", e?.code, e?.message || e);
    if (!pending && FILA.podeEnfileirar(content) && FILA.ehFalhaDeRede(e, navigator.onLine) && FILA.cabeNaFila(fila)) { await filaEntrar(peer, content); return; } // sem internet: a mensagem espera na fila e sai sozinha quando a conexão voltar
    if (pending) showPending($("pending-name").textContent, "Falhou. Toque em Enviar para tentar de novo.");
    if (!lerTexto()) { $("text").textContent = text; atualizaBotao(); } // devolve o que a pessoa tinha digitado
    if (resp && !replyTo) { replyTo = resp; mostrarResposta(); }
    note(sendError(e, peer));
  } finally { btn.disabled = false; if (tinhaFoco && document.activeElement !== $("text")) $("text").focus(); }
};

// ---------- Convites de grupo (links, QR code e pedidos de entrada) ----------
// O admin cria links (nome, validade, limite). O segredo do link e o apelido vão cifrados com a chave do grupo (qualquer admin, em qualquer aparelho, reabre o link); o servidor só guarda o
// HASH do segredo. Quem abre o link PEDE para entrar; um admin aceita (ou o link aceita sozinho com um admin online) e entrega a chave do grupo cifrada para a pessoa.
const CV = { pedidos: new Map(), ocupado: false, timer: null, espera: new Map(), esperaTimer: null, g: null, links: [], novo: { validade: CONV.VALIDADE_PADRAO, limite: CONV.LIMITE_PADRAO }, atual: null };
const cvPollMs = () => { try { const v = Number(localStorage.getItem("lacre:cv-poll")); if (Number.isFinite(v) && v >= 500) return v; } catch {} return 20000; };
const cvMsg = (id, t, ok = false) => { const m = $(id); m.textContent = t; m.className = "pg-msg" + (ok ? " ok" : ""); };
async function cvCifrar(g, apelido, segredo) { const r = await cifrarFoto(g.gk, g.id, new TextEncoder().encode(JSON.stringify({ n: apelido, s: segredo }))); return { c: plB64(r.data), i: r.iv }; }
async function cvAbrirBloco(g, b) { try { const o = JSON.parse(new TextDecoder().decode(await abrirFotoCifrada(g.gk, g.id, unb(b.c), b.i))); return typeof o?.s === "string" && o.s.length === CONV.TAM_SEGREDO ? { apelido: CONV.limpaApelido(o.n), segredo: o.s } : null; } catch { return null; } }
function cvDesenharQr(alvo, texto) { // QR feito aqui mesmo (biblioteca em vendor/qrcode.js), em SVG: nada é enviado a ninguém
  const q = qrcode(0, "M"); q.addData(texto); q.make(); const n = q.getModuleCount(), ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), fundo = document.createElementNS(ns, "rect"), cam = document.createElementNS(ns, "path");
  svg.setAttribute("viewBox", `0 0 ${n + 8} ${n + 8}`); svg.setAttribute("shape-rendering", "crispEdges"); svg.setAttribute("aria-hidden", "true");
  fundo.setAttribute("width", n + 8); fundo.setAttribute("height", n + 8); fundo.setAttribute("fill", "#fff");
  let d = ""; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
  cam.setAttribute("d", d); cam.setAttribute("fill", "#000"); svg.append(fundo, cam); alvo.replaceChildren(svg);
}
// ---- admin: lista de links ----
async function cvAbrirLista() {
  const g = giGrupo && grupos.get(giGrupo.id); if (!g?.admin || !g.gk) return; CV.g = g; cvMsg("cv-msg", ""); $("cv-lista").replaceChildren(); $("convites").showModal(); await cvDesenharLista();
}
async function cvDesenharLista() {
  const g = CV.g; if (!g) return; const { data, error } = await sb.rpc("convite_listar", { p_grupo: g.id }); if (error) return cvMsg("cv-msg", CONV.erroConvite(error));
  const links = CONV.limpaLinks(data), prontos = [];
  for (const l of links) { const b = await cvAbrirBloco(g, l.nome); if (b) prontos.push({ ...l, apelido: b.apelido, segredo: b.segredo }); }
  CV.links = prontos; $("cv-novo").hidden = prontos.length >= CONV.MAX_LINKS;
  $("cv-lista").replaceChildren(...prontos.map((l) => {
    const b = el("button", "linha"), ic = el("span", "ic"), tx = el("span", "tx"); b.type = "button"; b.dataset.id = l.id; ic.textContent = "🔗"; tx.append(el("b", null, l.apelido), el("small", null, CONV.rotuloLink(l)));
    b.append(ic, tx, el("span", "cv-seta", "›")); b.onclick = () => cvMostrarLink(l); return b;
  }));
  if (!prontos.length) $("cv-lista").append(el("p", "pg-nota", "Ainda não há links. Crie o primeiro abaixo."));
}
$("gi-convite").onclick = () => cvAbrirLista();
$("cv-novo").onclick = () => { cvMsg("cvn-msg", ""); $("cvn-nome").value = ""; $("cvn-aprovar").checked = true; CV.novo = { validade: CONV.VALIDADE_PADRAO, limite: CONV.LIMITE_PADRAO }; cvDesenharOpcoes(); $("convite-novo").showModal(); };
function cvDesenharOpcoes() {
  const mk = (lista, chave) => lista.map((o) => { const b = el("button", null, o.rotulo); b.type = "button"; b.dataset.id = o.id; b.setAttribute("aria-pressed", String(CV.novo[chave] === o.id)); b.onclick = () => { CV.novo[chave] = o.id; cvDesenharOpcoes(); }; return b; });
  $("cvn-validade").replaceChildren(...mk(CONV.VALIDADES, "validade")); $("cvn-limite").replaceChildren(...mk(CONV.LIMITES, "limite"));
}
$("cvn-criar").onclick = async () => {
  const g = CV.g; if (!g?.admin || !g.gk) return; const btn = $("cvn-criar"); btn.disabled = true; cvMsg("cvn-msg", "");
  try {
    const segredo = CONV.segredoNovo(), apelido = CONV.limpaApelido($("cvn-nome").value), v = CONV.validadeDe(CV.novo.validade), l = CONV.limiteDe(CV.novo.limite);
    const { error } = await sb.rpc("convite_criar", { p_grupo: g.id, p_codigo: await CONV.hashSegredo(segredo), p_nome: await cvCifrar(g, apelido, segredo), p_horas: v.horas, p_max: l.max, p_aprovar: $("cvn-aprovar").checked });
    if (error) return cvMsg("cvn-msg", CONV.erroConvite(error));
    $("convite-novo").close(); await cvDesenharLista(); const novo = CV.links.find((x) => x.segredo === segredo); if (novo) cvMostrarLink(novo);
  } catch (e) { cvMsg("cvn-msg", CONV.erroConvite(e)); } finally { btn.disabled = false; }
};
function cvMostrarLink(l) {
  const g = CV.g; if (!g) return; CV.atual = l; const url = CONV.montarLink(location.origin + location.pathname, l.segredo, g.gk);
  $("cvl-titulo").textContent = l.apelido; $("cvl-url").textContent = url; cvDesenharQr($("cvl-qr"), url); cvMsg("cvl-msg", "");
  $("cvl-info").textContent = `${CONV.rotuloLink(l)} · ${l.aprovar ? "um admin aprova cada pedido" : "aceita sozinho enquanto um admin estiver online"}`;
  $("cvl-compartilhar").hidden = typeof navigator.share !== "function"; if (!$("convite-link").open) $("convite-link").showModal();
}
$("cvl-copiar").onclick = async () => { try { await navigator.clipboard.writeText($("cvl-url").textContent); cvMsg("cvl-msg", "Link copiado.", true); } catch { cvMsg("cvl-msg", "Não deu para copiar. Toque no link para selecioná-lo."); } };
$("cvl-compartilhar").onclick = () => { navigator.share({ title: `Convite para o grupo ${CV.g?.nome || ""}`.trim(), url: $("cvl-url").textContent }).catch(() => {}); };
$("cvl-desligar").onclick = async () => {
  const l = CV.atual; if (!l) return; const r = await choose("Desligar este link?", `“${l.apelido}” para de valer agora e os pedidos que vieram só por ele somem. Quem já entrou continua no grupo.`, [{ value: "sim", label: "Desligar", cls: "primary" }, { value: "nao", label: "Cancelar", cls: "ghost" }]);
  if (r !== "sim") return; const { error } = await sb.rpc("convite_revogar", { p_id: l.id }); if (error) return cvMsg("cvl-msg", CONV.erroConvite(error));
  $("convite-link").close(); await cvDesenharLista(); cvConferirPedidos().catch(() => {});
};
// ---- admin: pedidos de entrada ----
async function cvAceitar(p) {
  const g = grupos.get(p.grupo); if (!g?.admin || !g.gk) return; const antes = [...g.membros.values()];
  const { error } = await sb.rpc("convite_aceitar", { p_grupo: g.id, p_user: p.user, p_chave: await embrulharPara(g.gk, g.id, { id: p.user, public_key: p.public_key }) });
  if (error) throw error; await atualizarGrupos(true); avisarMudanca(antes); // (os que já estavam no grupo atualizam a lista; quem entrou vê o grupo sozinho)
}
async function cvRecusar(p) { const { error } = await sb.rpc("convite_recusar", { p_grupo: p.grupo, p_user: p.user }); if (error) throw error; }
async function cvConferirPedidos() {
  if (!me || CV.ocupado) return; CV.ocupado = true;
  try {
    await atualizarGrupos().catch(() => {}); if (![...grupos.values()].some((g) => g.admin)) { CV.pedidos = new Map(); return cvAtualizarTela(); }
    const { data, error } = await sb.rpc("convite_pedidos"); if (error) return; const ps = CONV.limpaPedidos(data);
    for (const p of CONV.autoAceitar(ps)) { try { await cvAceitar(p); } catch (e) { console.warn("convite:", e?.message || e); } }
    const r2 = (await sb.rpc("convite_pedidos")).data; CV.pedidos = CONV.pedidosPorGrupo(CONV.limpaPedidos(r2 ?? data)); cvAtualizarTela();
  } finally { CV.ocupado = false; }
}
function cvAtualizarTela() { renderContacts(); cvPintarBarra(); if ($("convites").open) cvDesenharLista().catch(() => {}); if ($("grupo-info").open && giGrupo) { const g = grupos.get(giGrupo.id); if (g) cvPintarDados(g); } }
function cvPintarBarra() { // no alto do grupo aberto: o primeiro pedido, com Aceitar e Recusar
  const b = $("ped-barra"), g = active?.grupo ? active : null, lista = g?.admin ? CV.pedidos.get(g.id) || [] : [];
  if (!lista.length) { b.hidden = true; b.dataset.user = ""; return; }
  const p = lista[0]; b.hidden = false; b.dataset.user = p.user; $("ped-texto").textContent = CONV.textoPedido(p.username) + (lista.length > 1 ? ` (+${lista.length - 1})` : "");
  $("ped-ok").onclick = () => cvResolver(p, true); $("ped-no").onclick = () => cvResolver(p, false);
}
function cvPintarDados(g) {
  const lista = g.admin ? CV.pedidos.get(g.id) || [] : []; $("gi-pedidos").hidden = !lista.length;
  $("gi-ped-lista").replaceChildren(...lista.map((p) => {
    const row = el("div", "ped-linha"), av = el("span", "avatar"), tx = el("span", "tx"), ok = el("button", "ped-ok", "Aceitar"), no = el("button", "ped-no", "Recusar");
    pintarAvatar(av, { username: p.username, avatar: p.avatar }); tx.append(el("b", null, "@" + p.username), el("small", null, "Entrou pelo link")); ok.type = no.type = "button"; ok.dataset.user = p.user; no.dataset.user = p.user;
    ok.onclick = () => cvResolver(p, true); no.onclick = () => cvResolver(p, false); row.append(av, tx, ok, no); return row;
  }));
}
async function cvResolver(p, aceitar) {
  try { await (aceitar ? cvAceitar(p) : cvRecusar(p)); } catch (e) { note(CONV.erroConvite(e)); }
  await cvConferirPedidos().catch(() => {});
}
function cvIniciar() { // admins: confere os pedidos de tempos em tempos; quem pediu: acompanha até entrar
  try { const e = JSON.parse(localStorage.getItem("lacre:cv-espera:" + me.id) || "[]"); for (const x of Array.isArray(e) ? e : []) if (typeof x?.g === "string" && Date.now() - x.em < 3 * 86400000) CV.espera.set(x.g, { nome: String(x.n || "o grupo").slice(0, 60), em: x.em }); } catch {}
  clearInterval(CV.timer); CV.timer = setInterval(() => { if (!document.hidden) cvConferirPedidos().catch(() => {}); }, cvPollMs()); setTimeout(() => cvConferirPedidos().catch(() => {}), 2500); cvEsperaIniciar();
}
// ---- quem abriu o link ----
function cvGuardarEspera() { try { localStorage.setItem("lacre:cv-espera:" + me.id, JSON.stringify([...CV.espera].map(([g, v]) => ({ g, n: v.nome, em: v.em })))); } catch {} }
function cvEsperaIniciar() {
  clearInterval(CV.esperaTimer); if (!CV.espera.size) return;
  CV.esperaTimer = setInterval(async () => {
    if (document.hidden) return; await atualizarGrupos(true).catch(() => {});
    for (const [id, v] of [...CV.espera]) { const g = grupos.get(id); if (!g) { if (Date.now() - v.em > 3 * 86400000) CV.espera.delete(id); continue; } CV.espera.delete(id); cvGuardarEspera(); if (!CV.espera.size) clearInterval(CV.esperaTimer); await note(`Seu pedido foi aceito: você entrou em “${g.nome}”.`); open(g); }
  }, Math.min(8000, cvPollMs()));
}
async function conviteAbrir() {
  const l = conviteLink; if (!l || !me) return; const d = $("convite-ver"), fim = () => { conviteLink = null; try { sessionStorage.removeItem("lacre:convite"); } catch {} };
  const so = (t) => { $("cvv-nome").textContent = ""; $("cvv-info").textContent = t; $("cvv-pedir").hidden = true; $("cvv-abrir").hidden = true; };
  $("cvv-av").replaceChildren(); $("cvv-titulo").textContent = "Convite para um grupo"; cvMsg("cvv-msg", ""); so("Abrindo o convite…"); if (!d.open) d.showModal();
  const { data, error } = await sb.rpc("convite_ver", { p_codigo: await CONV.hashSegredo(l.segredo) }), r = Array.isArray(data) ? data[0] : null;
  if (error) return so(CONV.erroConvite(error));
  if (!r) { fim(); return so("Esse link não vale mais ou não existe. Peça um novo a quem convidou."); }
  const nome = await abrirNome(l.gk, r.grupo_id, r.nome).catch(() => null); if (!nome) { fim(); return so("Esse link está com problema (incompleto). Peça um novo a quem convidou."); }
  $("cvv-av").textContent = nome[0]?.toUpperCase() || "G"; $("cvv-titulo").textContent = "Entrar no grupo?"; $("cvv-nome").textContent = nome; const info = `${r.membros} ${r.membros === 1 ? "pessoa" : "pessoas"}`;
  const abrirBtn = $("cvv-abrir"), pedirBtn = $("cvv-pedir");
  if (r.ja_membro) { fim(); $("cvv-info").textContent = `${info} · você já está neste grupo.`; abrirBtn.hidden = false; pedirBtn.hidden = true; abrirBtn.onclick = async () => { await atualizarGrupos(true).catch(() => {}); const g = grupos.get(r.grupo_id); d.close(); if (g) open(g); }; return; }
  if (r.pedido) { fim(); CV.espera.set(r.grupo_id, { nome, em: Date.now() }); cvGuardarEspera(); cvEsperaIniciar(); $("cvv-info").textContent = `${info} · Pedido enviado. Um admin precisa aceitar; você avisa quando entrar.`; return; }
  if (!r.vale) { fim(); return so(`Esse link não está valendo agora (foi desligado, venceu ou lotou, ou o grupo está cheio).`); }
  $("cvv-info").textContent = `${info} · Um admin precisa aceitar o seu pedido. Você só vê as mensagens de depois que entrar.`; pedirBtn.hidden = false; abrirBtn.hidden = true;
  pedirBtn.onclick = async () => {
    pedirBtn.disabled = true; cvMsg("cvv-msg", "");
    try {
      const { data: res, error: err } = await sb.rpc("convite_pedir", { p_codigo: await CONV.hashSegredo(l.segredo) }); if (err) return cvMsg("cvv-msg", CONV.erroConvite(err));
      pedirBtn.hidden = true; fim();
      if (res === "ja_membro") { $("cvv-info").textContent = "Você já está neste grupo."; return; }
      CV.espera.set(r.grupo_id, { nome, em: Date.now() }); cvGuardarEspera(); cvEsperaIniciar(); $("cvv-info").textContent = `Pedido enviado! Um admin precisa aceitar. Quando aceitarem, o grupo aparece aqui e você é avisado.`;
    } catch (e) { cvMsg("cvv-msg", CONV.erroConvite(e)); } finally { pedirBtn.disabled = false; }
  };
}

// ---------- Buscar uma palavra dentro da conversa (no próprio aparelho, no histórico cifrado) ----------
// A lupa do alto da conversa abre uma barra com contador e setas. As palavras achadas ficam marcadas e as setas levam de uma para outra; mensagens mais antigas que a tela
// são trazidas (com 20 de contexto) na hora. Nada disso sai do aparelho: o servidor nunca vê o que se procura.
const BC = { aberta: false, itens: [], ids: [], pos: -1, termo: "", timer: null, seq: 0, marcadas: new Set(), conv: null };
function buscaTextoDe(e) { return BUSCA.textoBuscavel(e?.content); }
function buscaLimparMarcas() {
  for (const id of BC.marcadas) { const e = msgs.get(id); if (!e) continue; const v = e.wrap.querySelector(".vis"); if (v && v.querySelector("mark")) v.textContent = buscaTextoDe(e); e.wrap.classList.remove("busca-atual"); }
  BC.marcadas.clear();
}
function buscaMarcar() { // pinta as palavras em todas as mensagens achadas que estão na tela; a atual leva destaque forte
  buscaLimparMarcas(); const atual = BC.ids[BC.pos];
  for (const id of BC.ids) {
    const e = msgs.get(id); if (!e) continue; const v = e.wrap.querySelector(".vis"), texto = buscaTextoDe(e); if (!v || !texto) { if (id === atual) e.wrap.classList.add("busca-atual"); BC.marcadas.add(id); continue; }
    v.replaceChildren(...BUSCA.partes(texto, BC.termo).map((x) => { if (!x.m) return document.createTextNode(x.t); const mk = el("mark", id === atual ? "at" : null, x.t); return mk; }));
    if (id === atual) e.wrap.classList.add("busca-atual"); BC.marcadas.add(id);
  }
}
async function buscaTrazer(id) { // mostra uma mensagem mais antiga que a tela (com 20 de contexto antes dela)
  if (msgs.has(id) || !active) return;
  const doc = new Map(BC.itens.map((i) => [i.id, i])), noAr = [...msgs.keys()].filter(Number.isFinite), primeiro = noAr.length ? Math.min(...noAr) : Infinity;
  const anteriores = BC.itens.filter((i) => i.id < primeiro).map((i) => i.id), lista = BUSCA.antesDeMostrar(anteriores, id), ancora = $("messages").querySelector(".msg");
  for (const i of lista) {
    const e = doc.get(i)?.entry, c = e?.content; if (!c || !["text", "media", "deleted"].includes(c.type) || !Number.isFinite(Date.parse(e.at))) continue;
    const minha = !!e.mine || e.from === me.id, quem = active.grupo ? (minha ? me.id : e.from) : (minha ? me.id : active.id); if (typeof quem !== "string") continue;
    const m = { id: i, sender_id: quem, recipient_id: minha ? (active.grupo ? null : active.id) : me.id, grupo_id: active.grupo ? active.id : null, created_at: e.at, read_at: null, v: 2 };
    const lugar = el("div"); $("messages").insertBefore(lugar, ancora); addMessage(m, c, { em: lugar });
  }
}
async function buscaIr(id) {
  if (!msgs.has(id)) await buscaTrazer(id).catch(() => {});
  buscaMarcar(); const e = msgs.get(id); if (!e) return;
  e.wrap.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
}
function buscaDesenhar() {
  const n = BC.ids.length, ok = BUSCA.termoValido(BC.termo);
  $("busca-ct").textContent = ok ? BUSCA.contador(BC.pos, n) : ""; $("busca-cima").disabled = $("busca-baixo").disabled = n < 2;
}
async function buscaRodar() {
  const seq = ++BC.seq; BC.termo = $("busca-q").value;
  if (!BUSCA.termoValido(BC.termo)) { BC.ids = []; BC.pos = -1; buscaLimparMarcas(); return buscaDesenhar(); }
  if (!BC.itens.length) BC.itens = await historicoComId(me.id, active.id).catch(() => []);
  if (seq !== BC.seq) return;
  BC.ids = BUSCA.achar(BC.itens, BC.termo); BC.pos = BC.ids.length - 1; buscaDesenhar(); // começa pelo mais novo
  if (BC.ids.length) await buscaIr(BC.ids[BC.pos]); else buscaLimparMarcas();
}
async function buscaAbrir() {
  if (!active || BC.aberta) return; BC.aberta = true; BC.conv = active.id; BC.itens = []; BC.ids = []; BC.pos = -1; BC.termo = "";
  $("conv").classList.add("buscando"); $("busca-conv").hidden = false; $("busca-q").value = ""; buscaDesenhar(); $("busca-q").focus();
  BC.itens = await historicoComId(me.id, active.id).catch(() => []);
}
function buscaFechar() {
  if (!BC.aberta) return; BC.aberta = false; BC.seq++; clearTimeout(BC.timer); buscaLimparMarcas(); BC.ids = []; BC.itens = [];
  $("conv").classList.remove("buscando"); $("busca-conv").hidden = true; $("busca-q").value = "";
}
async function buscaPasso(dir) {
  const n = BC.ids.length; if (!n) return; BC.pos = BUSCA.passo(BC.pos, n, dir); buscaDesenhar(); await buscaIr(BC.ids[BC.pos]);
}
$("busca-btn").onclick = () => buscaAbrir();
$("busca-fechar").onclick = () => buscaFechar();
$("busca-cima").onclick = () => buscaPasso(-1);
$("busca-baixo").onclick = () => buscaPasso(1);
$("busca-q").oninput = () => { clearTimeout(BC.timer); BC.timer = setTimeout(() => buscaRodar().catch(() => {}), 220); };
$("busca-q").onkeydown = (e) => { if (e.key === "Escape") { e.preventDefault(); buscaFechar(); } else if (e.key === "Enter") { e.preventDefault(); clearTimeout(BC.timer); (BC.ids.length ? buscaPasso(e.shiftKey ? 1 : -1) : buscaRodar()).catch(() => {}); } };

// ---------- Pop-up de mensagem nova (no alto da tela) ----------
// Só com o site à vista, em tempo real, fora da conversa onde a mensagem chegou e sem janela aberta por cima. A prévia é decifrada aqui mesmo e nunca sai do aparelho.
let popTimer = null, popConv = null;
const popMs = () => { try { const v = Number(localStorage.getItem("lacre:pop-ms")); if (Number.isFinite(v) && v >= 300) return v; } catch {} return POP.POP_MS; };
const popOff = () => { try { return localStorage.getItem("lacre:pop") === "0"; } catch { return false; } };
function popFechar() { clearTimeout(popTimer); popConv = null; const b = $("pop-msg"); b.classList.remove("entra"); b.hidden = true; b.replaceChildren(); }
function popAgendar() { clearTimeout(popTimer); popTimer = setTimeout(popFechar, popMs()); }
async function popAviso(m, peer, g, aoVivo, conteudo = null) {
  if (!POP.devePop({ visivel: !document.hidden, aoVivo, conversaAberta: active?.id === (g ? g.id : peer.id), janelaAberta: !!document.querySelector("dialog[open]"), desligado: popOff() })) return;
  const c = conteudo ?? await readRow(m, peer).catch(() => null), texto = c ? POP.previaDe(c) : null; if (!texto) return;
  if (active?.id === (g ? g.id : peer.id) || document.querySelector("dialog[open]")) return; // (a conversa pode ter sido aberta enquanto decifrava)
  const conv = g || peer, b = $("pop-msg"), cartao = el("button", "pop-cartao"), av = el("span", "avatar"), w = el("span", "pop-w"), l1 = el("span", "pop-l1");
  cartao.type = "button"; if (g) { pintarAvatarGrupo(av, g); av.classList.add("grupo"); } else pintarAvatar(av, peer);
  l1.append(el("b", null, POP.tituloDoAviso(g ? g.nome : null, g ? nomeDe(m.sender_id) : peer.username)), el("time", null, "agora")); w.append(l1, el("span", "pop-txt", texto)); cartao.append(av, w);
  cartao.setAttribute("aria-label", `${l1.firstChild.textContent}: ${texto}. Toque para abrir a conversa`);
  cartao.onclick = () => { popFechar(); open(conv); };
  b.replaceChildren(cartao); popConv = conv.id; b.hidden = false; requestAnimationFrame(() => b.classList.add("entra")); popAgendar();
  b.onpointerenter = () => clearTimeout(popTimer); b.onpointerleave = popAgendar;
  let y0 = null; // deslizar para cima dispensa
  b.onpointerdown = (e) => { y0 = e.clientY; clearTimeout(popTimer); };
  b.onpointermove = (e) => { if (y0 !== null && e.clientY - y0 < -28) { y0 = null; popFechar(); } };
  b.onpointerup = b.onpointercancel = () => { if (y0 !== null) { y0 = null; popAgendar(); } };
}

// ---------- "Digitando…": mensagem avulsa e CIFRADA pelo canal em tempo real (nada é gravado) ----------
// Quem digita manda um bloco que SÓ o destinatário abre (conversa a dois: chave dos dois; grupo: chave do grupo). Quem não deve ver, só enxerga bytes embaralhados.
// Dentro do bloco vão a conversa, o remetente e a hora: um aviso copiado de outro lugar ou de ontem não vale.
const digOff = () => { try { return localStorage.getItem("lacre:digitando") === "0"; } catch { return false; } };
const unb = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
async function digitandoBloco(conv, parou) {
  const texto = JSON.stringify(DIG.conteudo(conv.id, me.id, Date.now(), parou));
  if (conv.grupo) { if (!conv.gk) return null; const r = await cifrarFoto(conv.gk, conv.id, new TextEncoder().encode(texto)); return { c: plB64(r.data), i: r.iv }; }
  if (!conv.public_key) return null; const r = await encrypt(myKeys.privateKey, conv.public_key, texto); return { c: r.ciphertext, i: r.iv };
}
function digitandoEnviar(conv, parou) {
  if (!presCanal || presCanal.state !== "joined") return;
  digitandoBloco(conv, parou).then((b) => { if (b) return presCanal.send({ type: "broadcast", event: "dig", payload: { u: me.id, ...b } }); }).catch(() => {});
}
function digitandoAviso() { // a cada tecla: avisa (no máximo a cada 3 s) e agenda a retirada do aviso se a pessoa parar
  if (!active || digOff()) return;
  if (!lerTexto().trim()) return digitandoParar();
  clearTimeout(digTimer); digTimer = setTimeout(digitandoParar, DIG.PARA_MS);
  const agora = Date.now(); if (digConv === active && agora - digUltimo < DIG.REENVIO_MS) return;
  digConv = active; digUltimo = agora; digitandoEnviar(active, false);
}
function digitandoParar() {
  clearTimeout(digTimer); if (!digConv) return; const conv = digConv; digConv = null; digUltimo = 0; digitandoEnviar(conv, true);
}
async function digitandoRecebe(payload) { // chegou um aviso: só conta se EU consigo abrir (é para mim) e se o conteúdo bate
  const sinal = DIG.limpaSinal(payload); if (!sinal || !myKeys || sinal.u === me.id) return;
  let achado = null; const dm = contacts.get(sinal.u);
  if (dm?.public_key) { try { const c = DIG.limpaConteudo(JSON.parse(await decrypt(myKeys.privateKey, dm.public_key, { ciphertext: sinal.c, iv: sinal.i })), Date.now()); if (c && c.c === me.id && c.u === sinal.u) achado = { conv: sinal.u, c }; } catch {} }
  if (!achado) for (const g of grupos.values()) { if (!g.gk || !g.membros.has(sinal.u)) continue; try { const c = DIG.limpaConteudo(JSON.parse(new TextDecoder().decode(await abrirFotoCifrada(g.gk, g.id, unb(sinal.c), sinal.i))), Date.now()); if (c && c.c === g.id && c.u === sinal.u) { achado = { conv: g.id, c }; break; } } catch {} }
  if (!achado) return;
  const k = `${achado.conv}|${sinal.u}`, tinha = digitandoDe.has(k);
  if (achado.c.s) digitandoDe.delete(k); else digitandoDe.set(k, { conv: achado.conv, uid: sinal.u, ate: Date.now() + DIG.VALE_MS });
  digitandoMuda(tinha !== digitandoDe.has(k));
}
function digitandoMuda(mudou) { // redesenha e agenda a conferência do prazo
  clearTimeout(digVerTimer); const { vivos, proximo } = DIG.aindaDigitando(digitandoDe, Date.now());
  if (vivos.length !== digitandoDe.size) { digitandoDe = new Map([...digitandoDe].filter(([, v]) => vivos.includes(v))); mudou = true; }
  if (mudou) { updateStatus(); renderContacts(); }
  if (vivos.length) digVerTimer = setTimeout(() => digitandoMuda(false), Math.max(50, proximo + 20));
}
function digitandoNomes(conv) { // nomes de quem está digitando nessa conversa agora
  if (!conv || !digitandoDe.size) return [];
  const uids = [...digitandoDe.values()].filter((x) => x.conv === conv.id && x.ate > Date.now()).map((x) => x.uid);
  return uids.map((u) => (conv.grupo ? conv.membros.get(u)?.username : conv.username) || "alguém");
}

// ---------- Mensagens escritas sem internet: ficam na fila (cifrada neste aparelho) e saem sozinhas quando a conexão volta ----------
let fila = [], filaOcupada = false;
async function filaCarregar() { fila = FILA.limpaFila(await metaGet(me.id, "fila").catch(() => null)); }
const filaSalvar = () => metaPut(me.id, "fila", fila).catch(() => {});
async function filaEntrar(conv, content) { fila.push(FILA.novoItem(conv, content)); await filaSalvar(); if (active === conv) filaPintar(true); }
function filaPintar(descer = false) { // desenha, no fim da conversa aberta, o que está esperando conexão
  const L = $("messages"); L.querySelectorAll(".msg.na-fila").forEach((n) => n.remove()); if (!active) return;
  const itens = FILA.daConversa(fila, active.id); if (!itens.length) return;
  for (const it of itens) {
    const wrap = el("div", "msg mine na-fila"), b = el("div", "bubble mine"), meta = el("div", "meta"), cancelar = el("button", "fila-cancelar", "Cancelar");
    wrap.dataset.fila = it.id; wrap.dataset.de = me.id;
    meta.append(el("span", "rcpt fila-st", "Aguardando conexão…")); b.append(el("span", "vis", it.content.text), meta);
    cancelar.type = "button"; cancelar.setAttribute("aria-label", "Cancelar o envio desta mensagem");
    cancelar.onclick = async () => { fila = FILA.semItem(fila, it.id); await filaSalvar(); filaPintar(); };
    wrap.append(b, cancelar); L.append(wrap);
  }
  if (descer || pertoDoFim()) L.scrollTop = L.scrollHeight;
}
async function filaEnviar() {
  if (filaOcupada || !me || !fila.length || !navigator.onLine) return; filaOcupada = true;
  try {
    while (fila.length) {
      const it = fila[0], conv = it.grupo ? grupos.get(it.conv) : contacts.get(it.conv);
      if (!conv) { fila = FILA.semItem(fila, it.id); await filaSalvar(); continue; } // a conversa não existe mais (saiu do grupo, por exemplo)
      let row;
      try { row = await enviar(conv, structuredClone(it.content)); }
      catch (e) {
        if (FILA.ehFalhaDeRede(e, navigator.onLine)) break; // ainda sem conexão: tenta de novo mais tarde
        fila = FILA.semItem(fila, it.id); await filaSalvar(); filaPintar(); note(`Uma mensagem que esperava conexão não pôde ser enviada. ${sendError(e, conv)}`); continue;
      }
      fila = FILA.semItem(fila, it.id); await filaSalvar();
      if (conv.grupo) tocarEfeitoDaMensagem(conv, me.id, row);
      if (active === conv) { $("messages").querySelector(`.msg.na-fila[data-fila="${CSS.escape(it.id)}"]`)?.remove(); $("msgs-empty")?.remove(); addMessage(row, it.content, { descer: true }); if (row.quem) { const en = msgs.get(row.id); if (en) { en.quem = row.quem; setReceipt(en); } } filaPintar(); }
    }
  } finally { filaOcupada = false; }
}

// ---------- Playlists: minhas playlists (sincronizadas e cifradas) e playlist tocando na conversa ----------
// Em conversa a dois é uma função livre (quem inicia controla). As músicas são trechos de 30 s da Apple ou vídeos inteiros do YouTube. O servidor guarda só o estado (faixa, posição, tocando, aleatório, loop) com a hora dele.
const PL = { col: PLM.colecaoVazia(), versao: 0, lida: false, edit: null, aqui: false, buscaTimer: null, buscaN: 0, apagarTimer: null, grav: Promise.resolve(),
  s: { sessao: null, timer: null, tick: null, relogio: PLM.relogio(), motor: null, ouvindo: true, bloqueado: false, aberta: false, erros: 0, alvo: null, vendo: 0 } };
const plCifrar = async (obj, pub) => { const r = await encrypt(myKeys.privateKey, pub, JSON.stringify(obj)); return { v: 1, ciphertext: r.ciphertext, iv: r.iv }; };
const plAbrirBloco = async (b, pub) => JSON.parse(await decrypt(myKeys.privateKey, pub, { ciphertext: b.ciphertext, iv: b.iv }));
async function plLer() {
  const { data, error } = await sb.rpc("playlists_ler"); if (error) throw error; const r = Array.isArray(data) ? data[0] : data;
  if (r) { let rem = PLM.colecaoVazia(); try { rem = PLM.limpaColecao(await plAbrirBloco(r.dados, me.public_key)); } catch {} PL.col = PLM.mesclar(PL.col, rem); PL.versao = Number(r.versao) || 0; } else PL.versao = 0;
  PL.lida = true;
}
function plSalvar(novo) { // grava na fila; se outro aparelho gravou antes (conflito), lê, junta e grava de novo
  PL.col = PLM.limpaColecao(novo);
  const f = async () => { for (let i = 0; i < 4; i++) { const bloco = await plCifrar(PL.col, me.public_key), { data, error } = await sb.rpc("playlists_gravar", { p_dados: bloco, p_versao: PL.versao }); if (!error) { PL.versao = Number(data) || PL.versao; return; } if (/conflito/.test(String(error.message))) { await plLer(); continue; } throw error; } throw new Error("conflito"); };
  return (PL.grav = PL.grav.catch(() => {}).then(f));
}
const plMuda = (fn) => { const c = structuredClone(PL.col); fn(c); return plSalvar(c); };
const plAcha = (id) => PL.col.listas.find((l) => l.id === id) || null;
PL.minhas = [];
const plLog = (...x) => { try { if (localStorage.getItem("lacre:pl-debug")) (window.__plLog ||= []).push(`${Date.now() % 1e6} ${x.join(" ")}`); } catch {} }; // (só para os testes: um rastro do que a playlist fez)
async function plCarregarMinhas() { // as minhas playlists que estão tocando num grupo agora (item da loja): nelas não dá para pôr música nova
  const { data, error } = await sb.rpc("playlist_minhas"); if (error || !Array.isArray(data)) return; const out = [];
  for (const r of data) { if (!r.grupo_id) continue; const g = grupos.get(r.grupo_id); if (!g || !r.ate) continue; try { const c = PLM.limpaSessaoFaixas(await plAbrirBlocoG(g, r.faixas)); if (c?.pl) out.push({ pl: c.pl, ate: Date.parse(r.ate), grupo: g.nome || "grupo" }); } catch {} }
  PL.minhas = out; if ($("pl-editor").open) plDesenharEditor();
}
const plTrava = (id) => PL.minhas.find((x) => x.pl === id && x.ate > Date.now() + PL.s.relogio.dif()) || null;
const plMsg = (t, id = "pl-msg") => { $(id).textContent = t || ""; };
// ----- Ícones (pelo DOM) -----
const PL_ICONES = { play: "M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z", pausa: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z", prox: "M6 5.5v13l9-6.5zM16.5 5.5h2v13h-2z", ant: "M18 5.5v13l-9-6.5zM5.5 5.5h2v13h-2z", parar: "M6.5 6.5h11v11h-11z", baixo: "M6 9l6 6 6-6", cima: "M6 15l6-6 6 6", mudo: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9.5l5 5M20.5 9.5l-5 5", som: "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11", mais: "M12 5v14M5 12h14", sobe: "M12 18V6M6 12l6-6 6 6", desce: "M12 6v12M6 12l6 6 6-6", x: "M6 6l12 12M18 6L6 18", nota: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" };
const PL_CHEIOS = new Set(["play", "pausa", "prox", "ant", "parar"]);
function plIcone(nome, tam = 20) {
  const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), cheio = PL_CHEIOS.has(nome);
  for (const [k, v] of Object.entries({ width: String(tam), height: String(tam), viewBox: "0 0 24 24", fill: cheio ? "currentColor" : "none", stroke: cheio ? "none" : "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) s.setAttribute(k, v);
  if (nome === "aleatorio") for (const d of ["M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"]) { const p = document.createElementNS(ns, "path"); p.setAttribute("d", d); s.append(p); }
  else if (nome === "loop") for (const d of ["M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3", "M11 10l1.5-1v6"]) { const p = document.createElementNS(ns, "path"); p.setAttribute("d", d); s.append(p); }
  else { const p = document.createElementNS(ns, "path"); p.setAttribute("d", PL_ICONES[nome] || PL_ICONES.nota); s.append(p); }
  return s;
}
const plBotao = (icone, rotulo, onclick, { cls = "", pressed = null, off = false } = {}) => { const b = el("button", cls); b.type = "button"; b.setAttribute("aria-label", rotulo); b.title = rotulo; b.append(plIcone(icone)); if (pressed !== null) b.setAttribute("aria-pressed", String(pressed)); b.disabled = off; b.onclick = onclick; return b; };
// ----- Página "Playlists" -----
async function plAbrirPagina(aqui) {
  PL.aqui = !!aqui && !!active; $("playlists").showModal(); plMsg("");
  const c = $("pl-ctx"); c.hidden = !PL.aqui; c.textContent = PL.aqui ? (active.grupo ? "Em grupo, a playlist toca como item da loja de Selos (se o admin ligou)." : `Escolha uma playlist para tocar com @${active.username}. Quem inicia controla; as duas pessoas ouvem.`) : "";
  plDesenharLista(); if (!PL.lida) { plMsg("Carregando suas playlists…"); try { await plLer(); plMsg(""); } catch { plMsg("Não foi possível carregar agora. Tente de novo."); } plDesenharLista(); }
}
function plDesenharLista() {
  const box = $("pl-lista"); $("pl-vazio").hidden = PL.col.listas.length > 0; $("pl-nova").disabled = PL.col.listas.length >= PLM.MAX_PLAYLISTS;
  box.replaceChildren(...PL.col.listas.map((l) => {
    const c = el("div", "pl-cartao"), bt = el("div", "pl-bt"), ed = el("button", null, "Editar"); ed.type = "button"; ed.onclick = () => plAbrirEditor(l.id);
    c.append(el("b", null, l.nome), el("small", null, `${l.faixas.length} ${l.faixas.length === 1 ? "música" : "músicas"}`));
    if (PL.aqui) { const t = el("button", "primary", active.grupo ? "Comprar para o grupo" : "▶ Tocar aqui"); t.type = "button"; t.disabled = !l.faixas.length; t.onclick = () => plTocarAqui(l.id); bt.append(t); }
    bt.append(ed); c.append(bt); return c;
  }));
}
$("pl-menu").onclick = () => plAbrirPagina(false);
$("plbtn").onclick = () => { bandeja(false); plAbrirPagina(true); };
$("pl-nova").onclick = async () => {
  if (PL.col.listas.length >= PLM.MAX_PLAYLISTS) return; const id = PLM.novoId();
  try { await plMuda((c) => { c.listas.push({ id, nome: `Playlist ${c.listas.length + 1}`, faixas: [], mod: Date.now() }); }); plDesenharLista(); plAbrirEditor(id); } catch { plMsg("Não foi possível criar agora."); }
};
// ----- Editor -----
function plAbrirEditor(id) { PL.edit = id; const l = plAcha(id); if (!l) return; plCarregarMinhas().catch(() => {}); $("pl-nome-in").value = l.nome; plMsg("", "pl-emsg"); plDesenharEditor(); if (!$("pl-editor").open) $("pl-editor").showModal(); }
function plDesenharEditor() {
  const l = plAcha(PL.edit); if (!l) return; $("pl-vazia").hidden = l.faixas.length > 0; const trava = plTrava(l.id); $("pl-add-btn").disabled = l.faixas.length >= PLM.MAX_FAIXAS || !!trava; $("pl-trava").hidden = !trava; if (trava) $("pl-trava").textContent = `Esta playlist está tocando no grupo “${trava.grupo}” até ${horaFim(trava.ate - PL.s.relogio.dif())}. Até lá não dá para pôr músicas novas nela (você ainda pode tirar e mudar a ordem).`;
  $("pl-musicas").replaceChildren(...l.faixas.map((f, i) => {
    const li = el("li"), im = f.t === "y" ? el("img") : f.ca ? el("img") : el("span", "pl-sem", f.t === "y" ? "YT" : "♪"), t = el("div", "t");
    if (im.tagName === "IMG") { im.alt = ""; im.loading = "lazy"; im.src = f.t === "y" ? PLM.capaYoutube(f.id) : f.ca; }
    t.append(el("b", null, f.ti), el("small", null, f.t === "y" ? `YouTube${f.du ? " · " + mmss(f.du) : ""}` : `${f.ar || "Apple"} · trecho de 30 s`));
    const sobe = plBotao("sobe", "Subir", () => plMover(i, -1), { off: i === 0 }), desce = plBotao("desce", "Descer", () => plMover(i, 1), { off: i === l.faixas.length - 1 }), tira = plBotao("x", "Tirar da playlist", () => plTirar(i));
    li.append(im, t, sobe, desce, tira); return li;
  }));
}
const plMudaLista = (fn) => plMuda((c) => { const l = c.listas.find((x) => x.id === PL.edit); if (l) { fn(l); l.mod = Date.now(); } }).then(() => { plDesenharEditor(); plDesenharLista(); }).catch(() => plMsg("Não foi possível salvar agora.", "pl-emsg"));
const plMover = (i, d) => plMudaLista((l) => { const j = i + d; if (j >= 0 && j < l.faixas.length) [l.faixas[i], l.faixas[j]] = [l.faixas[j], l.faixas[i]]; });
const plTirar = (i) => plMudaLista((l) => { l.faixas.splice(i, 1); });
$("pl-nome-in").onchange = () => { const nome = $("pl-nome-in").value.trim().slice(0, PLM.MAX_NOME); if (!nome) { $("pl-nome-in").value = plAcha(PL.edit)?.nome || ""; return; } plMudaLista((l) => { l.nome = nome; }); };
$("pl-apagar").onclick = async () => {
  const b = $("pl-apagar"); if (!b.dataset.c) { b.dataset.c = "1"; b.textContent = "Apagar mesmo?"; clearTimeout(PL.apagarTimer); PL.apagarTimer = setTimeout(() => { delete b.dataset.c; b.textContent = "Apagar esta playlist"; }, 4000); return; }
  delete b.dataset.c; b.textContent = "Apagar esta playlist"; const id = PL.edit;
  try { await plMuda((c) => { c.listas = c.listas.filter((x) => x.id !== id); c.apagadas[id] = Date.now(); }); $("pl-editor").close(); plDesenharLista(); } catch { plMsg("Não foi possível apagar agora.", "pl-emsg"); }
};
$("pl-editor").addEventListener("close", () => { delete $("pl-apagar").dataset.c; $("pl-apagar").textContent = "Apagar esta playlist"; PL.edit = null; });
// ----- Adicionar música: Apple (busca) ou YouTube (link) -----
const plAba = (y) => { $("pl-tela-a").hidden = y; $("pl-tela-y").hidden = !y; $("pl-aba-a").setAttribute("aria-pressed", String(!y)); $("pl-aba-y").setAttribute("aria-pressed", String(y)); };
$("pl-aba-a").onclick = () => plAba(false); $("pl-aba-y").onclick = () => plAba(true);
$("pl-add-btn").onclick = () => { plAba(false); $("pl-busca").value = ""; $("pl-res").replaceChildren(); plMsg("Digite o nome de uma música ou de um artista.", "pl-res-msg"); $("pl-link").value = ""; plMsg("Cole o endereço de um vídeo (youtube.com ou youtu.be). A música toca inteira, pelo player do YouTube.", "pl-link-msg"); $("pl-add").showModal(); setTimeout(() => $("pl-busca").focus(), 60); };
$("pl-add-fechar").onclick = () => $("pl-add").close();
$("pl-add").addEventListener("close", () => { clearTimeout(PL.buscaTimer); PL.buscaN++; plDesenharEditor(); });
const plJaTem = (f) => !!plAcha(PL.edit)?.faixas.some((x) => PLM.chaveFaixa(x) === PLM.chaveFaixa(f));
async function plAdicionar(f, msgId) {
  const l = plAcha(PL.edit); if (!l) return false; if (plTrava(l.id)) { plMsg("Esta playlist está tocando no grupo: não dá para pôr músicas novas agora.", msgId); return false; } if (l.faixas.length >= PLM.MAX_FAIXAS) { plMsg(`A playlist já tem ${PLM.MAX_FAIXAS} músicas.`, msgId); return false; } if (plJaTem(f)) { plMsg("Essa música já está na playlist.", msgId); return false; }
  try { await plMuda((c) => { const x = c.listas.find((y) => y.id === PL.edit); if (x) { x.faixas.push(f); x.mod = Date.now(); } }); plMsg(`Adicionada: ${f.ti} ✓`, msgId); plDesenharEditor(); plDesenharLista(); return true; } catch { plMsg("Não foi possível salvar agora.", msgId); return false; }
}
$("pl-busca").oninput = () => {
  clearTimeout(PL.buscaTimer); const termo = $("pl-busca").value.trim(); if (termo.length < 2) { PL.buscaN++; $("pl-res").replaceChildren(); plMsg(termo ? "Digite pelo menos 2 letras." : "Digite o nome de uma música ou de um artista.", "pl-res-msg"); return; }
  plMsg("Buscando…", "pl-res-msg"); PL.buscaTimer = setTimeout(async () => {
    const n = ++PL.buscaN, ctrl = new AbortController(); try {
      const trilha = termoTrilha(termo), [br, tr1, tr2] = await Promise.all([appleBusca(termo, "BR", 40, ctrl), ...["BR", "US"].map((p) => (trilha ? appleBusca(trilha, p, 25, ctrl).catch(() => []) : []))]); if (n !== PL.buscaN) return;
      let grupos = [{ itens: br }, { itens: [...tr1, ...tr2].filter((x) => albumOficial(x.album)) }]; if (combinar(termo, grupos).length < 5) grupos.push({ itens: await appleBusca(termo, "US", 30, ctrl).catch(() => []) }); if (n !== PL.buscaN) return;
      const lista = combinar(termo, grupos, 40); $("pl-res").replaceChildren(...lista.map((r) => {
        const li = el("li"), b = el("button"), im = el("img"), t = el("span", "t"); im.alt = ""; im.loading = "lazy"; im.src = r.capa; t.append(el("b", null, r.titulo), el("small", null, r.artista)); b.type = "button"; b.append(im, t, plIcone("mais")); li.append(b);
        b.onclick = async () => { const f = PLM.limpaFaixa({ t: "a", id: r.id, ti: r.titulo, ar: r.artista, pr: r.previa, ca: r.capa }); if (f) { b.disabled = true; await plAdicionar(f, "pl-res-msg"); b.disabled = false; } }; return li;
      })); plMsg(lista.length ? "" : "Nenhuma música encontrada.", "pl-res-msg");
    } catch { if (n === PL.buscaN) plMsg("Não foi possível buscar agora. Verifique a conexão.", "pl-res-msg"); }
  }, 450);
};
$("pl-link-ok").onclick = async () => {
  const id = PLM.idYoutube($("pl-link").value); if (!id) { plMsg("Esse não parece o link de um vídeo do YouTube.", "pl-link-msg"); return; } if (plJaTem({ t: "y", id })) { plMsg("Essa música já está na playlist.", "pl-link-msg"); return; }
  const b = $("pl-link-ok"); b.disabled = true; plMsg("Verificando o vídeo…", "pl-link-msg");
  try { const s = await sondarYoutube(id), f = PLM.limpaFaixa({ t: "y", id, ti: s.titulo, ar: s.autor, du: s.duracao }); if (f && (await plAdicionar(f, "pl-link-msg"))) $("pl-link").value = ""; }
  catch (e) { plMsg(e?.codigo === 101 || e?.codigo === 150 ? "Este vídeo não deixa tocar fora do YouTube. Escolha outro." : e?.codigo === 100 ? "Vídeo não encontrado ou privado." : e?.codigo === 0 ? "Não consegui verificar o vídeo a tempo. Tente de novo." : "Este vídeo não pode ser usado.", "pl-link-msg"); }
  b.disabled = false;
};
// ----- Tocar na conversa -----
const plB64 = (u8) => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };
async function plCifrarG(g, obj) { const { data, iv } = await cifrarFoto(g.gk, g.id, new TextEncoder().encode(JSON.stringify(obj))); return { v: 1, ciphertext: plB64(data), iv }; } // (grupo: cifrada com a chave do grupo)
const plAbrirBlocoG = async (g, b) => JSON.parse(new TextDecoder().decode(await abrirFotoCifrada(g.gk, g.id, Uint8Array.from(atob(b.ciphertext), (c) => c.charCodeAt(0)), b.iv)));
const plPar = () => (!active ? null : active.grupo ? { id: active.id, rpcVer: "playlist_ver_grupo", args: { p_grupo: active.id }, abrir: (b) => plAbrirBlocoG(active, b) } : { id: active.id, rpcVer: "playlist_ver_dm", args: { p_outro: active.id }, abrir: (b) => plAbrirBloco(b, active.public_key) });
const plNomeDe = (id) => (id === me.id ? "você" : active?.grupo ? active.membros.get(id)?.username || "alguém" : active?.username || "alguém");
async function plTocarAqui(listaId) {
  const l = plAcha(listaId); if (!l || !l.faixas.length || !active) return; plMotor().destravar();
  if (active.grupo) { PL.pre = listaId; $("playlists").close(); abrirCompra(active, "playlist").catch(() => {}); return; }
  plMsg("Iniciando…");
  try {
    const blob = await plCifrar({ pl: l.id, nome: l.nome, faixas: l.faixas }, active.public_key), { error } = await sb.rpc("playlist_iniciar_dm", { p_outro: active.id, p_faixas: blob, p_estado: PLM.estadoParaServidor(PLM.estadoInicial()) });
    if (error) { plMsg(PLM.erroPlaylist(error)); return; }
    $("playlists").close(); PL.s.ouvindo = true; PL.s.bloqueado = false; PL.s.sessao = null; await plPoll();
  } catch { plMsg("Não foi possível iniciar agora."); }
}
function plMotor() {
  const S = PL.s; if (S.motor) return S.motor;
  return (S.motor = criarMotor({ palco: $("pl-palco"), log: plLog, aoFim: () => plFim(), aoErro: () => plErroFaixa(),
    aoBloquear: () => { plLog("bloqueou"); S.bloqueado = true; plDesenharBarra(); plEsperaToque(); },
    aoInfo: ({ duracao }) => { const f = S.sessao?.faixas[S.sessao.estado.f]; if (f && f.t === "y" && !f.du) f.du = duracao; } }));
}
function plEsperaToque() { // o navegador só deixa o som começar depois de um toque da pessoa: o próximo toque em qualquer lugar da tela libera e retoma (sem precisar achar o botão)
  const S = PL.s; if (S.esperaToque) return; S.esperaToque = true;
  addEventListener("pointerup", () => { S.esperaToque = false; if (!S.bloqueado || !S.sessao) return; plMotor().destravar(); S.bloqueado = false; plReconciliar(true); setTimeout(plDesenharBarra, 400); }, { once: true, capture: true }); // (a barra só é redesenhada depois: se o toque foi num botão, o clique dele não pode se perder)
}
const plDono = () => PL.s.sessao?.dono === me.id;
const plBase = () => { const ses = PL.s.sessao, { e, pos } = plEfetivo(ses); return { ...e, p: pos }; }; // o estado de agora, com a posição de agora (para mudar um modo sem voltar a música ao começo)
const posicaoBruta = (ses) => PLM.posicaoAgora(ses.estado, PL.s.relogio.agora(), ses.em);
function plEfetivo(ses) { // o estado de agora, já passando por faixas que acabaram desde que foi gravado (para o caso de ninguém ter atualizado)
  const S = PL.s; let e = ses.estado, em = ses.em, pos = PLM.posicaoAgora(e, S.relogio.agora(), em), n = ses.faixas.length;
  for (let i = 0; i < 6 && e.t; i++) { const d = PLM.duracaoDaFaixa(ses.faixas[e.f]); if (!d || pos < d - 0.3) break; if (e.l) { pos = Math.min(pos, d); break; } pos -= d; e = PLM.fimNatural(e, n); } // (com repetir, a música recomeça quando o player avisa que acabou: não se adivinha)
  return { e, pos };
}
function plReconciliar(forcar = false) {
  const S = PL.s, ses = S.sessao; if (!ses) return; const m = plMotor(), { e, pos } = plEfetivo(ses), f = ses.faixas[e.f]; if (!f) return;
  if (!S.ouvindo) { if (m.faixa) m.parar(); return; }
  const pulo = ses.forcaPulo; ses.forcaPulo = false;
  if (!m.faixa || m.faixa.t !== f.t || m.faixa.id !== f.id || forcar) { if (e.t || forcar) m.tocar(f, pos, e.t).catch(() => {}); else m.tocar(f, e.p, false).catch(() => {}); return; }
  if (pulo) m.ir(e.t ? pos : e.p); // (o dono avançou ou voltou o tempo: todos vão junto, qualquer que seja a distância)
  if (e.t) { if (!pulo && Math.abs(m.posicao() - pos) > (f.t === "y" ? 10 : 2.5)) m.ir(pos); // (no YouTube cada pessoa pode ver um anúncio de tamanho diferente antes da música: só corrige se a diferença for grande)
    if (!m.tocando() && (!S.bloqueado || S.retomouVer !== ses.versao)) { S.retomouVer = ses.versao; m.retomar(); } } else { if (m.tocando()) m.pausar(); }
}
function plAplicarLinha(row) {
  const S = PL.s; if (!row) { if (S.sessao) { S.sessao = null; plMotor().parar(); S.bloqueado = false; S.erros = 0; S.aberta = false; plDesenharBarra(); } return Promise.resolve(); }
  S.relogio.acerta(Date.parse(row.agora)); const ehNova = !S.sessao || S.sessao.id !== row.id; if (!ehNova && S.ocupado > 0) return Promise.resolve();
  const aplicar = () => { const ses = S.sessao; if (!ses || Number(row.versao) === ses.versao) return; ses.versao = Number(row.versao); const e = PLM.limpaEstado(row.estado, ses.faixas.length); if (!e) return; if (ses.pulo !== undefined && (e.s || 0) !== ses.pulo) ses.forcaPulo = true; ses.pulo = e.s || 0; ses.estado = e; ses.em = Date.parse(row.em); S.erros = 0; plReconciliar(); plDesenharBarra(); };
  if (!ehNova) { S.sessao.dono = row.dono; S.sessao.ate = row.ate ? Date.parse(row.ate) : null; aplicar(); return Promise.resolve(); }
  const par = plPar(); if (!par || S.vendo === row.id) return Promise.resolve(); S.vendo = row.id;
  return sb.rpc("playlist_faixas", { p_sessao: row.id }).then(async ({ data, error }) => {
    if (error || !data) { S.vendo = 0; return; } let conteudo = null; try { conteudo = PLM.limpaSessaoFaixas(await par.abrir(data)); } catch {} if (!conteudo) { S.vendo = 0; return; }
    if (plPar()?.id !== par.id) return; S.sessao = { id: row.id, dono: row.dono, ate: row.ate ? Date.parse(row.ate) : null, nome: conteudo.nome, pl: conteudo.pl, faixas: conteudo.faixas, versao: -1, estado: PLM.estadoInicial(), em: Date.now() }; S.ouvindo = true; S.erros = 0; aplicar(); S.vendo = 0;
  });
}
async function plPoll() {
  const par = plPar(); if (!par || PL.s.ocupado > 0) return; const alvo = active.id;
  try { const { data, error } = await sb.rpc(par.rpcVer, par.args); if (error || !active || active.id !== alvo) return; await plAplicarLinha(Array.isArray(data) ? data[0] || null : data || null); } catch {}
}
function plAoAbrir() { plAoSair(); if (!active) return; const S = PL.s; S.timer = setInterval(plPoll, 3000); S.tick = setInterval(plTique, 500); plPoll(); }
function plAoSair() { const S = PL.s; clearInterval(S.timer); clearInterval(S.tick); S.timer = S.tick = null; S.sessao = null; S.vendo = 0; S.bloqueado = false; S.aberta = false; S.erros = 0; S.ocupado = 0; S.motor?.parar(); $("pl-barra").hidden = true; $("pl-gaveta").hidden = true; }
// ----- Ações de quem controla -----
async function plAcao(novo, { pulo = false } = {}) {
  const S = PL.s, ses = S.sessao; if (!ses || !plDono()) return; if (pulo) { ses.forcaPulo = true; ses.pulo = novo.s || 0; } plLog("acao", JSON.stringify(novo)); ses.estado = novo; ses.em = S.relogio.agora(); plReconciliar(); plDesenharBarra();
  S.ocupado = (S.ocupado || 0) + 1; // (enquanto a ação não chega ao servidor, o que o servidor diz é velho: não deixa passar por cima)
  try { const { error } = await sb.rpc("playlist_controlar", { p_sessao: ses.id, p_estado: PLM.estadoParaServidor(novo) }); if (error) plAviso(PLM.erroPlaylist(error)); } catch { plAviso("Não foi possível agora. Tente de novo."); }
  S.ocupado = Math.max(0, (S.ocupado || 1) - 1); if (!S.ocupado) plPoll();
}
function plFim() { const S = PL.s, ses = S.sessao; plLog("fim", ses?.estado.f, S.motor?.faixa?.id); if (!ses) return; const novo = PLM.fimNatural(ses.estado, ses.faixas.length); if (plDono()) plAcao(novo); else { ses.estado = novo; ses.em = S.relogio.agora(); plReconciliar(); plDesenharBarra(); } }
function plErroFaixa() {
  const S = PL.s, ses = S.sessao; plLog("erro", ses?.estado.f, S.motor?.faixa?.id); if (!ses) return; S.erros++; if (S.erros > ses.faixas.length) { plAviso("Nenhuma música desta playlist pôde tocar aqui."); S.motor?.parar(); return; }
  plAviso("Pulei uma música que não toca aqui."); const novo = PLM.pular(ses.estado, ses.faixas.length, 1); if (plDono()) plAcao(novo); else { ses.estado = novo; ses.em = S.relogio.agora(); plReconciliar(); plDesenharBarra(); }
}
const plAviso = (t) => { const p = $("pl-aviso"); p.textContent = t || ""; p.hidden = !t; if (t) setTimeout(() => { if (p.textContent === t) { p.hidden = true; p.textContent = ""; } }, 5000); };
// ----- Barra na conversa -----
function plTique() {
  const S = PL.s, ses = S.sessao; if (ses?.ate && S.relogio.agora() >= ses.ate) { plAplicarLinha(null); return; } if (!ses || $("pl-barra").hidden) return; const m = S.motor, f = ses.faixas[ses.estado.f]; if (!f) return;
  const { e, pos } = plEfetivo(ses), dur = PLM.duracaoDaFaixa(f) || m?.duracao() || 0, atual = S.ouvindo && m?.faixa ? m.posicao() : pos;
  if (e.t && dur && (plDono() || S.ouvindo) && S.fimGuarda !== ses.em && posicaoBruta(ses) >= dur + 1.5) { S.fimGuarda = ses.em; plLog("fim-por-tempo"); plFim(); return; } // (rede de segurança: se o player não avisou que a música acabou, passa pela hora)
  const pct = dur ? `${Math.max(0, Math.min(100, (atual / dur) * 100))}%` : "0%"; $("pl-fio").style.width = pct; const sk = $("pl-seek"); sk.disabled = !plDono() || !dur; if (!S.arrastando) { sk.max = String(Math.max(1, Math.round(dur || 1))); sk.value = String(Math.round(atual)); } sk.style.setProperty("--p", pct); $("pl-t1").textContent = mmss(S.arrastando ? Number(sk.value) : atual); $("pl-t2").textContent = dur ? mmss(dur) : "";
  if (S.ouvindo && !S.bloqueado && e.t && m?.faixa && (m.faixa.id !== f.id || m.faixa.t !== f.t)) plReconciliar(); // (o estado avançou sozinho: acompanha)
}
function plDesenharBarra() {
  const S = PL.s, ses = S.sessao, barra = $("pl-barra"); barra.hidden = !ses; if (!ses) { $("pl-gaveta").hidden = true; return; }
  const e = ses.estado, n = ses.faixas.length, f = ses.faixas[e.f], dono = plDono(), titulo = f ? f.ti : "", controla = `${dono ? "você controla" : `@${plNomeDe(ses.dono)} controla`}${ses.ate ? ` · até ${horaFim(ses.ate - S.relogio.dif())}` : ""}`;
  $("pl-nome").textContent = titulo; $("pl-sub").textContent = `${ses.nome} · ${controla}`; $("pl-faixa").textContent = `${f ? PLM.rotuloFaixa(f) : ""} · ${controla}`; $("pl-g-nome").textContent = titulo; $("pl-g-sub").textContent = `${ses.nome} · ${controla}`;
  for (const id of ["pl-capa", "pl-g-capa"]) { const capa = $(id); capa.replaceChildren(); if (f && (f.t === "y" || f.ca)) { const im = el("img"); im.alt = ""; im.src = f.t === "y" ? PLM.capaYoutube(f.id) : f.ca; capa.append(im); } else capa.append(plIcone("nota")); }
  const ab = $("pl-abrir"); ab.replaceChildren(plIcone("cima")); ab.setAttribute("aria-expanded", String(S.aberta)); $("pl-gaveta").hidden = !S.aberta;
  // linha fina: o que se usa no dia a dia (pausar/continuar e próxima, para quem controla; "Ativar o som" quando o navegador bloqueou)
  const rapidos = []; if (S.bloqueado && S.ouvindo) { const t = el("button", "pl-rot grande", "Ativar o som"); t.type = "button"; t.title = "O navegador bloqueou o som automático. Toque para ouvir."; t.onclick = () => { plMotor().destravar(); S.bloqueado = false; plReconciliar(true); plDesenharBarra(); }; rapidos.push(t); }
  if (dono) rapidos.push(plBotao(e.t ? "pausa" : "play", e.t ? "Pausar" : "Tocar", () => plAcao(e.t ? PLM.pausar(ses.estado, S.relogio.agora(), ses.em) : PLM.continuar(ses.estado)), { cls: "pl-q" }), plBotao("prox", "Próxima música", () => plAcao(PLM.pular(ses.estado, n, 1)), { cls: "pl-q" }));
  $("pl-rapidos").replaceChildren(...rapidos);
  // gaveta: tudo (só desenhada quando aberta)
  if (S.aberta) {
    const ctl = $("pl-ctl"), btns = [];
    if (dono) { btns.push(plBotao("ant", "Música anterior", () => plAcao(PLM.pular(ses.estado, n, -1))), plBotao(e.t ? "pausa" : "play", e.t ? "Pausar" : "Tocar", () => plAcao(e.t ? PLM.pausar(ses.estado, S.relogio.agora(), ses.em) : PLM.continuar(ses.estado)), { cls: "grande" }),
      plBotao("prox", "Próxima música", () => plAcao(PLM.pular(ses.estado, n, 1))), plBotao("aleatorio", "Ordem aleatória", () => plAcao(PLM.alternarAleatorio(plBase(), n)), { pressed: e.a }), plBotao("loop", "Repetir esta música", () => plAcao(PLM.alternarLoop(plBase())), { pressed: e.l }), plBotao("parar", "Parar a playlist", () => plParar())); }
    else { const o = el("button", "pl-rot", S.ouvindo ? "Parar de ouvir" : "Ouvir"); o.type = "button"; o.onclick = () => { S.ouvindo = !S.ouvindo; if (S.ouvindo) { plMotor().destravar(); S.bloqueado = false; } plReconciliar(true); plDesenharBarra(); }; btns.push(o); }
    btns.push(plBotao(S.mudo ? "mudo" : "som", S.mudo ? "Ligar o som" : "Silenciar neste aparelho", () => { S.mudo = !S.mudo; plMotor().mudo(S.mudo); plDesenharBarra(); })); ctl.replaceChildren(...btns);
    $("pl-faixas").replaceChildren(...ses.faixas.map((x, i) => { const li = el("li"), b = el("button"); b.type = "button"; b.disabled = !dono; if (i === e.f) b.setAttribute("aria-current", "true"); b.append(el("span", "n", String(i + 1)), el("span", "t", PLM.rotuloFaixa(x))); b.onclick = () => plAcao(PLM.irPara(ses.estado, i, n)); li.append(b); return li; }));
  }
  $("pl-palco").hidden = !(f && f.t === "y" && S.ouvindo); const av = $("pl-aviso"); if (S.bloqueado && S.ouvindo) { av.hidden = false; av.textContent = "O navegador bloqueou o som. Toque em “Ativar o som” (ou em qualquer lugar da tela) para ouvir."; } else if (av.textContent.startsWith("O navegador bloqueou")) { av.hidden = true; av.textContent = ""; }
}
// Barra de tempo: quem controla arrasta ou toca para avançar/voltar a música, e os outros aparelhos vão junto
$("pl-seek").oninput = () => { PL.s.arrastando = true; $("pl-t1").textContent = mmss(Number($("pl-seek").value)); };
$("pl-seek").onchange = () => { const S = PL.s, ses = S.sessao; S.arrastando = false; if (!ses || !plDono()) return; plAcao(PLM.buscar(plBase(), Number($("pl-seek").value)), { pulo: true }); };
$("pl-seek").onblur = () => { PL.s.arrastando = false; };
$("pl-abrir").onclick = () => { PL.s.aberta = !PL.s.aberta; plDesenharBarra(); };
$("pl-fechar-g").onclick = () => { PL.s.aberta = false; plDesenharBarra(); };
addEventListener("keydown", (e) => { if (e.key === "Escape" && PL.s.aberta && !document.querySelector("dialog[open]")) { PL.s.aberta = false; plDesenharBarra(); } });
async function plParar() { const ses = PL.s.sessao; if (!ses || !plDono()) return; const { error } = await sb.rpc("playlist_parar", { p_sessao: ses.id }); if (error) plAviso(PLM.erroPlaylist(error)); plPoll(); }

// ---------- Transcrição de áudios (Whisper no próprio aparelho; o áudio e o texto nunca saem dele) ----------
// Botão "Transcrever" em cada áudio. O modelo (Base ou Melhor/Small) é baixado do próprio site uma vez e fica no aparelho; roda num worker, sem travar a tela.
const TR_CHAVE = "lacre:transc-modelo";
const tr = { modelo: (() => { try { return limpaModelo(localStorage.getItem(TR_CHAVE)); } catch { return MODELO_PADRAO; } })(), w: null, ocioso: null, atual: null, alvo: null, textos: new Map(), estado: { base: false, small: false } };
const trSalvaModelo = (id) => { tr.modelo = limpaModelo(id); try { localStorage.setItem(TR_CHAVE, tr.modelo); } catch {} };
function trWorker() {
  clearTimeout(tr.ocioso);
  if (!tr.w) {
    const u = new URL("./transcricao-worker.js", import.meta.url); u.search = new URL(import.meta.url).search;
    const w = tr.w = new Worker(u, { type: "module" });
    w.onmessage = (e) => { const d = e.data || {}, h = tr.atual; if (!h) return; if (d.tipo === "progresso") h.progresso?.(d.baixado, d.total); else if (d.tipo === "estado") h.estado?.(d.fase); else if (d.tipo === "pronto") h.ok(d.texto); else if (d.tipo === "erro") h.erro(new Error(d.mensagem || "falhou")); };
    w.onerror = () => { const h = tr.atual; trMataWorker(); h?.erro(new Error("Não foi possível iniciar a transcrição neste aparelho.")); };
  }
  return tr.w;
}
function trMataWorker() { clearTimeout(tr.ocioso); try { tr.w?.terminate(); } catch {} tr.w = null; }
const trDescansa = () => { clearTimeout(tr.ocioso); tr.ocioso = setTimeout(() => { if (!tr.atual) trMataWorker(); }, 90000); }; // (solta a memória do modelo depois de um tempo parado)
function trExecuta(modelo, audio, hooks) { // uma transcrição por vez
  return new Promise((ok, erro) => {
    tr.atual = { ...hooks, ok: (t) => { tr.atual = null; trDescansa(); ok(t); }, erro: (e) => { tr.atual = null; trDescansa(); erro(e); } };
    try { trWorker().postMessage({ tipo: "transcrever", id: 1, modelo, audio }, [audio.buffer]); } catch (e) { tr.atual = null; erro(e); }
  });
}
function blocoTranscricao(c) {
  const raiz = el("div", "transc"), btn = el("button", "transc-btn", "Transcrever"), msg = el("p", "transc-msg"), saida = el("div", "transc-saida"), rod = el("div", "transc-rod"), res = el("div", "transc-resumo");
  res.hidden = true;
  btn.type = "button"; btn.setAttribute("aria-label", "Transcrever este áudio em texto"); msg.setAttribute("role", "status"); saida.hidden = true; rod.hidden = true; msg.hidden = true;
  const ui = { c, btn, msg, saida, rod, res, texto: "" };
  const mostra = (t) => { msg.hidden = !t; msg.textContent = t || ""; };
  ui.mostra = mostra;
  const textoPronto = (t, modelo) => {
    saida.hidden = false; saida.replaceChildren(el("p", null, t || "(não entendi nada neste áudio)")); rod.hidden = false; mostra("");
    const trocar = el("button", null, `Modelo: ${MODELOS[modelo].nome} · trocar`), copiar = el("button", null, "Copiar"), ocultar = el("button", null, "Ocultar");
    for (const b of [trocar, copiar, ocultar]) b.type = "button";
    trocar.onclick = () => trAbrirFolha(ui); copiar.onclick = async () => { try { await navigator.clipboard.writeText(t); copiar.textContent = "Copiado ✓"; setTimeout(() => { copiar.textContent = "Copiar"; }, 1800); } catch { copiar.textContent = "Não foi possível copiar"; } };
    ocultar.onclick = () => { saida.hidden = true; rod.hidden = true; btn.hidden = false; btn.textContent = "Mostrar transcrição"; };
    ui.texto = t || ""; const botoes = [trocar, copiar, ocultar];
    if (RS.ofereceResumo(t, rsMin())) { const resumir = el("button", "transc-resumir", rs.textos.has(c.path) ? "Ver o resumo" : "Resumir"); resumir.type = "button"; resumir.setAttribute("aria-label", "Resumir esta transcrição com inteligência artificial, no aparelho"); resumir.onclick = () => rsPedir(ui); botoes.unshift(resumir); }
    rod.replaceChildren(...botoes); btn.hidden = true; if (rs.textos.has(c.path)) rsMostrar(ui, rs.textos.get(c.path));
  };
  ui.pronto = textoPronto;
  btn.onclick = async () => {
    const guardado = tr.textos.get(c.path); if (guardado && btn.textContent === "Mostrar transcrição") { textoPronto(guardado.texto, guardado.modelo); return; }
    if (await modeloBaixado(tr.modelo)) trComecar(ui, tr.modelo); else trAbrirFolha(ui);
  };
  raiz.append(btn, msg, saida, rod, res); return raiz;
}
// ---------- Resumo com IA (modelo baixado do Hugging Face, versão fixa e conferida; roda no aparelho) ----------
const rs = { w: null, ocioso: null, atual: null, alvo: null, baixando: null, textos: new Map() };
const rsMin = () => { try { const v = Number(localStorage.getItem("lacre:resumo-min")); if (Number.isFinite(v) && v >= 10) return v; } catch {} return RS.MIN_CHARS_RESUMO; }; // (os testes baixam o limite)
function rsWorker() {
  clearTimeout(rs.ocioso);
  if (!rs.w) {
    const u = new URL("./resumo-worker.js", import.meta.url); u.search = new URL(import.meta.url).search;
    const w = rs.w = new Worker(u, { type: "module" });
    w.onmessage = (e) => { const d = e.data || {}, h = rs.atual; if (!h) return; if (d.tipo === "estado") h.estado?.(d.fase); else if (d.tipo === "pronto") h.ok(d); else if (d.tipo === "erro") h.erro(new Error(d.mensagem || "Não foi possível resumir agora.")); };
    w.onerror = () => { const h = rs.atual; rsMataWorker(); h?.erro(new Error("Não foi possível iniciar o resumo neste aparelho (pouca memória?).")); };
  }
  return rs.w;
}
function rsMataWorker() { clearTimeout(rs.ocioso); try { rs.w?.terminate(); } catch {} rs.w = null; }
const rsDescansa = () => { clearTimeout(rs.ocioso); rs.ocioso = setTimeout(() => { if (!rs.atual) rsMataWorker(); }, 60000); }; // (solta a memória do modelo logo que fica parado: ele é grande)
function rsExecuta(texto, hooks) { // um resumo por vez
  return new Promise((ok, erro) => {
    rs.atual = { ...hooks, ok: (d) => { rs.atual = null; rsDescansa(); ok(d); }, erro: (e) => { rs.atual = null; rsMataWorker(); erro(e); } };
    try { rsWorker().postMessage({ tipo: "resumir", id: 1, texto }); } catch (e) { rs.atual = null; erro(e); }
  });
}
async function rsPedir(ui) {
  if (rs.textos.has(ui.c.path)) { rsMostrar(ui, rs.textos.get(ui.c.path)); return; }
  const mem = RS.memoriaOk(navigator.deviceMemory); if (!mem.ok) { ui.mostra(mem.aviso); return; }
  if (await modeloResumoBaixado()) return rsComecar(ui);
  rs.alvo = ui; await rsDesenharFolha(); $("rs-folha").showModal();
}
async function rsComecar(ui) {
  if (rs.atual) { ui.mostra("Já há um resumo em andamento. Espere ele terminar."); return; }
  const botao = ui.rod.querySelector(".transc-resumir"), cancelar = el("button", "transc-cancelar", "Cancelar o resumo"); cancelar.type = "button";
  cancelar.onclick = () => { const h = rs.atual; rsMataWorker(); h?.erro(new Error("Resumo cancelado.")); };
  if (botao) { botao.disabled = true; botao.after(cancelar); } ui.mostra("Carregando o modelo…");
  try {
    const r = await rsExecuta(ui.texto, { estado: (f) => ui.mostra(f === "resumindo" ? `Resumindo (${RS.estimativaResumo(ui.texto.length)}). Pode continuar usando o Lacre enquanto isso.` : "Carregando o modelo… (na primeira vez demora um pouco mais)") });
    rs.textos.set(ui.c.path, { resumo: r.resumo, cortou: !!r.cortou }); ui.mostra(""); if (botao) botao.textContent = "Ver o resumo"; rsMostrar(ui, rs.textos.get(ui.c.path));
  } catch (e) { ui.mostra(String(e?.message || "Não foi possível resumir agora.")); }
  cancelar.remove(); if (botao) botao.disabled = false;
}
function rsMostrar(ui, r) { // o resumo aparece embaixo da transcrição, sempre com o aviso de que é automático
  const topicos = RS.topicos(r.resumo), lista = el("ul", "transc-topicos"); for (const t of topicos) lista.append(el("li", null, t));
  const copiar = el("button", null, "Copiar"), ocultar = el("button", null, "Ocultar"), modelo = el("button", null, "Modelo de IA…"); for (const b of [copiar, ocultar, modelo]) b.type = "button";
  copiar.onclick = async () => { try { await navigator.clipboard.writeText(topicos.map((t) => "- " + t).join("\n")); copiar.textContent = "Copiado ✓"; setTimeout(() => { copiar.textContent = "Copiar"; }, 1800); } catch { copiar.textContent = "Não deu"; } };
  ocultar.onclick = () => { ui.res.hidden = true; };
  modelo.onclick = async () => { rs.alvo = ui; await rsDesenharFolha(); $("rs-folha").showModal(); };
  ui.res.replaceChildren(el("p", "transc-resumo-tit", "Resumo automático — pode errar: confira datas, valores e nomes"), lista, ...(r.cortou ? [el("p", "transc-resumo-nota", "A transcrição era muito longa: só o começo foi resumido.")] : []), el("div", "transc-rod", ""));
  ui.res.lastChild.append(copiar, ocultar, modelo); ui.res.hidden = false;
}
async function rsDesenharFolha(aviso) { // aviso: texto que deve ficar na tela (senão ele é recalculado)
  const baixado = await modeloResumoBaixado(), mem = RS.memoriaOk(navigator.deviceMemory), ui = rs.alvo;
  $("rs-mb").textContent = `${RS.mbTotais()} MB`; $("rs-lista").hidden = baixado; $("rs-prog").hidden = !rs.baixando; $("rs-apagar").hidden = !baixado || !!rs.baixando;
  $("rs-intro").textContent = baixado ? "O modelo de IA já está neste aparelho. O resumo é feito aqui mesmo: o áudio e o texto nunca saem dele." : "Um modelo de inteligência artificial pequeno resume a transcrição aqui mesmo, no seu aparelho. O áudio e o texto nunca saem dele.";
  $("rs-ir").hidden = false; $("rs-ir").disabled = !mem.ok || !!rs.baixando; $("rs-ir").textContent = rs.baixando ? "Baixando…" : baixado ? "Resumir" : `Baixar (${RS.mbTotais()} MB) e resumir`;
  $("rs-fechar").textContent = rs.baixando ? "Cancelar o download" : "Agora não";
  if (aviso !== undefined) $("rs-aviso").textContent = aviso; else if (!rs.baixando) $("rs-aviso").textContent = mem.aviso || (baixado && ui?.texto ? `Neste texto, deve levar ${RS.estimativaResumo(ui.texto.length)}.` : "");
}
$("rs-ir").onclick = async () => {
  const ui = rs.alvo; if (rs.baixando) return; const baixado = await modeloResumoBaixado();
  if (baixado) { $("rs-folha").close(); if (ui) rsComecar(ui); return; }
  const ctl = new AbortController(); rs.baixando = ctl; let feito = 0; const total = RS.bytesTotais(); $("rs-prog").value = 0; await rsDesenharFolha(); $("rs-aviso").textContent = "Baixando o modelo… não feche esta tela.";
  try {
    await baixarModeloResumo({ sinal: ctl.signal, progresso: (n) => { feito += n; const p = Math.min(100, Math.round((feito / total) * 100)); $("rs-prog").value = p; $("rs-aviso").textContent = `Baixando e conferindo o modelo… ${p}% (${RS.pesoLegivel(feito)} de ${RS.pesoLegivel(total)})`; } });
    rs.baixando = null; $("rs-folha").close(); if (ui) rsComecar(ui);
  } catch (e) { rs.baixando = null; await rsDesenharFolha(e?.name === "AbortError" ? "Download cancelado. O que já foi conferido fica guardado." : String(e?.message || "Não foi possível baixar o modelo agora. Tente de novo com uma boa conexão.")); }
};
$("rs-apagar").onclick = async () => { await apagarModeloResumo(); rsMataWorker(); rs.textos.clear(); await rsDesenharFolha("Modelo apagado do aparelho."); };
$("rs-fechar").onclick = () => { if (rs.baixando) { rs.baixando.abort(); return; } $("rs-folha").close(); };
$("rs-folha").addEventListener("cancel", (e) => { if (rs.baixando) { e.preventDefault(); rs.baixando.abort(); } });
async function trComecar(ui, modelo) {
  if (tr.atual) { ui.mostra("Já há uma transcrição em andamento. Espere ela terminar."); return; }
  ui.btn.disabled = true; ui.mostra("Preparando o áudio…");
  try {
    const bytes = await bytesDaMidia(ui.c), dec = await decodificarAudio(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), 16000);
    if (dec.duracao > MAX_TRANSCRICAO_S) throw new Error(`Só dá para transcrever áudios de até ${Math.round(MAX_TRANSCRICAO_S / 60)} minutos.`);
    const audio = paraMono(dec.canais), baixado = await modeloBaixado(modelo);
    ui.mostra(baixado ? "Carregando o modelo…" : `Baixando o modelo ${MODELOS[modelo].nome} (${mbDoModelo(modelo)} MB), só desta vez…`);
    const texto = await trExecuta(modelo, audio, {
      progresso: (b, t) => ui.mostra(`Baixando o modelo ${MODELOS[modelo].nome}… ${Math.min(100, Math.round((b / (t || 1)) * 100))}%`),
      estado: (f) => ui.mostra(f === "transcrevendo" ? `Transcrevendo (${estimativa(modelo, dec.duracao)} neste aparelho)…` : "Carregando o modelo…"),
    });
    tr.textos.set(ui.c.path, { texto, modelo }); ui.pronto(texto, modelo); tr.estado[modelo] = true;
  } catch (e) { ui.mostra(String(e?.message || "Não foi possível transcrever agora.")); }
  ui.btn.disabled = false;
}
// Folha para escolher o modelo (e baixar/apagar). Abre na primeira vez, quando o modelo ainda não está no aparelho, e no "trocar".
async function trDesenharFolha() {
  for (const id of IDS_MODELOS) tr.estado[id] = await modeloBaixado(id);
  for (const b of $("tr-modelos").children) {
    const id = b.dataset.modelo, ok = tr.estado[id]; b.setAttribute("aria-pressed", String(tr.modelo === id));
    b.querySelector(".tr-st").textContent = ok ? "já está no aparelho" : `baixar ${mbDoModelo(id)} MB`;
  }
  const id = tr.modelo, ok = tr.estado[id], alvo = tr.alvo, dur = Number(alvo?.c?.dur) || 0;
  $("tr-ir").textContent = ok ? "Transcrever" : `Baixar (${mbDoModelo(id)} MB) e transcrever`; $("tr-apagar").hidden = !ok; $("tr-apagar").textContent = `Apagar o modelo ${MODELOS[id].nome} do aparelho`;
  $("tr-aviso").textContent = ok ? (dur ? `Neste áudio de ${mmss(dur)}, deve levar ${estimativa(id, dur)} (em celular mais fraco, mais).` : "") : `Será baixado do próprio site e fica guardado neste aparelho. Use Wi-Fi: são ${mbDoModelo(id)} MB.${id === "small" ? " Esse modelo usa bastante memória e pode não funcionar em celulares mais simples." : ""}`;
}
function trAbrirFolha(ui) { tr.alvo = ui; $("tr-folha").showModal(); trDesenharFolha(); }
for (const b of $("tr-modelos").children) b.onclick = () => { trSalvaModelo(b.dataset.modelo); trDesenharFolha(); };
$("tr-ir").onclick = () => { const ui = tr.alvo; $("tr-folha").close(); if (ui) trComecar(ui, tr.modelo); };
$("tr-apagar").onclick = async () => { await apagarModelo(tr.modelo); trMataWorker(); await trDesenharFolha(); };
$("tr-fechar").onclick = () => $("tr-folha").close();

// ---------- Música nas conversas (cartão no estilo do Instagram) ----------
// Busca no catálogo público da Apple, trecho de até 30 s escolhido por quem envia; o áudio (já sem metadados) e a capa vão CIFRADOS como qualquer mídia.
// Quem recebe só toca a janela escolhida (começo + duração). Funciona em conversas a dois e em grupos.
let musicaAtual = null; // o cartão que está tocando (só um por vez)
function svgMusica(classe, formas) { // ícone feito pelo DOM (o projeto não usa innerHTML)
  const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg");
  for (const [k, v] of Object.entries({ class: classe, width: "30", height: "30", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" })) s.setAttribute(k, v);
  for (const [tag, attrs] of formas) { const e = document.createElementNS(ns, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); s.append(e); }
  return s;
}
const iconesPlay = () => [svgMusica("toca", [["path", { d: "M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" }]]), svgMusica("pausa", [["rect", { x: "6", y: "5", width: "4", height: "14", rx: "1.5" }], ["rect", { x: "14", y: "5", width: "4", height: "14", rx: "1.5" }]])];
function cartaoMusica(m, fonte) { // m: { titulo, artista, ini, dur } (lido na hora de tocar, então a prévia acompanha os controles); fonte: { capaUrl(), audioUrl(), preparar?() }
  const card = el("div", "mu-card"), disco = el("div", "mu-disco"), rot = el("span", "mu-rotulo"), capa = el("button", "mu-capa"), play = el("span", "mu-play");
  card.setAttribute("role", "group"); card.setAttribute("aria-label", `Música: ${m.titulo}, ${m.artista}`); capa.type = "button"; play.append(...iconesPlay()); play.setAttribute("aria-hidden", "true");
  disco.append(rot); capa.append(play, el("span", "mu-tit", m.titulo), el("span", "mu-art", m.artista)); card.append(disco, capa);
  Promise.resolve().then(() => fonte.capaUrl()).then((url) => { if (!url) return; const im = new Image(); im.alt = ""; im.draggable = false; im.onload = () => capa.prepend(im); im.src = url; rot.style.backgroundImage = `url("${url}")`; }).catch(() => {});
  let a = null, tocando = false;
  const marcar = (v) => { tocando = v; card.classList.toggle("tocando", v); capa.setAttribute("aria-label", `${v ? "Pausar" : "Tocar"} o trecho de ${m.titulo}, ${m.artista}`); };
  const ctl = { parar() { if (a) { a.pause(); try { a.currentTime = m.ini; } catch {} } marcar(false); if (musicaAtual === ctl) musicaAtual = null; } };
  card.parar = ctl.parar; card.posicao = () => (a ? a.currentTime : m.ini); marcar(false);
  const iniciar = async () => { // toca o trecho desde o começo dele (a prévia também chama isto sozinha: ao escolher a música e ao mexer no trecho)
    if (musicaAtual && musicaAtual !== ctl) musicaAtual.parar();
    try {
      if (!a) { a = fonte.elemento || new Audio(); a.preload = "auto"; a.addEventListener("timeupdate", () => { if (a.currentTime >= m.ini + m.dur - 0.05) ctl.parar(); }); a.addEventListener("ended", () => ctl.parar()); }
      const url = await fonte.audioUrl(); if (a.dataset.url !== url) { a.src = url; a.dataset.url = url; }
      a.currentTime = m.ini; musicaAtual = ctl; marcar(true); await a.play();
    } catch { ctl.parar(); }
  };
  card.tocar = iniciar; capa.onclick = () => (tocando ? ctl.parar() : iniciar());
  if (fonte.preparar && "IntersectionObserver" in window) { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); fonte.preparar(); } }, { rootMargin: "200px" }); io.observe(card); } // (baixa o áudio um pouco antes de aparecer, para tocar na hora)
  return card;
}
let silencioMu = null;
function destravarAudio() { // celulares só deixam tocar sozinho um som cujo player foi "autorizado" por um toque: cria o player AGORA (no toque na música) e toca 20 ms de silêncio
  const a = new Audio();
  try { silencioMu ??= URL.createObjectURL(new Blob([pcm16ParaWav(new Int16Array(441), 22050)], { type: "audio/wav" })); a.src = silencioMu; a.play().then(() => a.pause()).catch(() => {}); } catch {}
  return a;
}
const mu = { mostrados: 0, obs: null, retoma: null, timer: null, ctrl: null, sessao: null, escolhida: null, audio: null, capa: null, m: null, card: null, conv: null };
const buscaTela = (busca) => { $("mu-busca-tela").hidden = !busca; $("mu-trecho-tela").hidden = busca; };
function limpaPrevia(soltar = true) { // para o que toca e solta os arquivos da prévia (os que foram enviados já estão no cache de mídia)
  clearInterval(mu.rel); clearTimeout(mu.retoma); mu.card?.parar?.(); mu.card = null; if (soltar) { for (const x of [mu.audio, mu.capa]) if (x?.url) URL.revokeObjectURL(x.url); } mu.audio = null; mu.capa = null; mu.m = null; mu.escolhida = null; mu.sessao = null;
}
function abrirMusica() {
  if (!active) return; mu.conv = active; limpaPrevia(); buscaTela(true); $("mu-busca").value = ""; $("mu-lista").replaceChildren(); $("mu-destaque").hidden = true; $("mu-msg").textContent = "Digite o nome de uma música ou de um artista."; $("mu-trecho-msg").textContent = "";
  $("musica-folha").showModal(); setTimeout(() => $("mu-busca").focus(), 60);
}
$("musica").onclick = () => { bandeja(false); abrirMusica(); };
$("musica-folha").addEventListener("close", () => { clearTimeout(mu.timer); mu.obs?.disconnect(); mu.ctrl?.abort(); limpaPrevia(); mu.conv = null; });
$("mu-busca").oninput = () => {
  clearTimeout(mu.timer); const termo = $("mu-busca").value.trim();
  if (termo.length < 2) { mu.ctrl?.abort(); buscaMu.n++; mu.obs?.disconnect(); mu.mostrados = 0; $("mu-lista").replaceChildren(); $("mu-destaque").hidden = true; $("mu-msg").textContent = termo ? "Digite pelo menos 2 letras." : "Digite o nome de uma música ou de um artista."; return; }
  $("mu-msg").textContent = "Buscando…"; mu.timer = setTimeout(() => buscarMusica(termo), 450);
};
const buscaMu = { n: 0 };
async function appleBusca(termo, pais, limite, ctrl) {
  const r = await fetch(urlBusca(termo, pais, limite), { signal: ctrl.signal, referrerPolicy: "no-referrer", credentials: "omit" }); if (!r.ok) throw new Error("busca");
  return limpaBusca(await r.json(), pais === "BR" ? "br" : "us", limite);
}
function desenharResultados(lista, fim) { // o melhor resultado (se bem à frente dos outros) ganha um cartão maior no topo; o resto aparece 20 por vez e vai soltando mais conforme se desce a lista
  const d = destaque(lista), resto = d ? lista.filter((x) => x !== d) : lista, ligar = (x, b) => { b.type = "button"; b.onclick = () => escolherMusica(x).catch(() => {}); return b; };
  const item = (x) => { const li = el("li"), b = el("button"), im = el("img"), t = el("span", "t"); im.alt = ""; im.loading = "lazy"; im.src = x.capa; t.append(el("b", null, x.titulo), el("small", null, x.artista)); b.append(im, t); li.append(ligar(x, b)); return li; };
  const box = $("mu-destaque"); box.hidden = !d; box.replaceChildren();
  if (d) { const b = el("button"), im = el("img"), t = el("span", "t"); im.alt = ""; im.src = d.capa; t.append(el("b", null, d.titulo), el("small", null, d.artista)); b.append(im, t); box.append(el("b", "mu-rot", "Melhor resultado"), ligar(d, b)); }
  const ul = $("mu-lista"), quanto = Math.max(PAGINA_RESULTADOS, mu.mostrados); mu.obs?.disconnect(); mu.mostrados = 0; ul.replaceChildren();
  const mais = (n) => { // põe mais n músicas no fim; se ainda sobram, deixa um marcador que, ao aparecer na tela, chama a próxima leva
    ul.querySelector(".mu-mais, .mu-fim")?.remove(); mu.obs?.disconnect(); ul.append(...resto.slice(mu.mostrados, mu.mostrados + n).map(item)); mu.mostrados = Math.min(resto.length, mu.mostrados + n);
    if (mu.mostrados < resto.length) { const m = el("li", "mu-mais", "Carregando mais…"); ul.append(m); if (typeof IntersectionObserver === "function") { mu.obs = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) mais(PAGINA_RESULTADOS); }, { rootMargin: "400px" }); mu.obs.observe(m); } }
    else if (fim && resto.length > PAGINA_RESULTADOS) ul.append(el("li", "mu-fim", "Fim dos resultados da Apple para essa busca."));
  };
  mais(quanto);
  $("mu-msg").textContent = lista.length ? "" : fim ? "Nenhuma música encontrada. Tente o nome do artista ou outra parte do título." : "Buscando…";
}
async function buscarMusica(termo) {
  mu.ctrl?.abort(); mu.mostrados = 0; const ctrl = mu.ctrl = new AbortController(), minha = ++buscaMu.n, grupos = [], vivo = () => !ctrl.signal.aborted && minha === buscaMu.n;
  const mostrar = (fim) => { if (vivo()) desenharResultados(combinar(termo, grupos, MAX_BUSCA), fim); };
  try {
    const trilha = termoTrilha(termo); // (junto com a busca normal, procura a trilha sonora original da obra: "death note" também traz as músicas oficiais do anime)
    const [principal, oficiaisBr, oficiaisUs] = await Promise.all([appleBusca(termo, "BR", 100, ctrl), ...["BR", "US"].map((p) => (trilha ? appleBusca(trilha, p, 50, ctrl).catch(() => []) : []))]); // (algumas trilhas só existem na loja dos EUA)
    grupos.push({ itens: principal }, { itens: [...oficiaisBr, ...oficiaisUs].filter((x) => albumOficial(x.album)) }); if (!vivo()) return; mostrar(false);
    let lista = combinar(termo, grupos, MAX_BUSCA);
    if (lista.length < 5 || lista[0].score < 60) { // reserva: a loja do Brasil achou pouco ou nada de bom, tenta também a dos EUA
      if (!lista.length) $("mu-msg").textContent = "Buscando também na loja dos EUA…";
      grupos.push({ itens: await appleBusca(termo, "US", 50, ctrl).catch(() => []) }); if (!vivo()) return; lista = combinar(termo, grupos, MAX_BUSCA); mostrar(false);
    }
    if (!lista.length || lista[0].score < 40) { // ainda nada bom: variações da busca (sem acento, só as palavras longas, sem a última letra)
      for (const alt of termosAmpliados(termo)) {
        const [a, b] = await Promise.all([appleBusca(alt, "BR", 15, ctrl).catch(() => []), appleBusca(alt, "US", 10, ctrl).catch(() => [])]); if (!vivo()) return;
        grupos.push({ itens: a }, { itens: b }); lista = combinar(termo, grupos, MAX_BUSCA); mostrar(false); if (lista.length && lista[0].score >= 50) break;
      }
    }
    mostrar(true);
  } catch { if (vivo()) $("mu-msg").textContent = "Não foi possível buscar agora. Verifique a conexão e tente de novo."; }
}
async function baixarPrevia(url) {
  const r = await fetch(url, { referrerPolicy: "no-referrer", credentials: "omit" }); if (!r.ok) throw new Error("previa");
  const buf = await r.arrayBuffer(); if (buf.byteLength < 2000 || buf.byteLength > 5 * 1048576) throw new Error("previa"); return buf;
}
function baixarCapa(url) { // pela <img> (a política de segurança libera as capas da Apple), redesenhada em JPEG 600x600: sem metadados e com tamanho previsível
  return new Promise((ok, falha) => {
    const im = new Image(); im.crossOrigin = "anonymous"; im.referrerPolicy = "no-referrer";
    im.onload = async () => { try { const c = el("canvas"); c.width = c.height = 600; c.getContext("2d").drawImage(im, 0, 0, 600, 600); const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85)); if (!blob) throw new Error("capa"); ok({ bytes: new Uint8Array(await blob.arrayBuffer()), url: URL.createObjectURL(blob) }); } catch { falha(new Error("capa")); } };
    im.onerror = () => falha(new Error("capa")); im.src = url;
  });
}
const duracaoDoAudio = (url) => new Promise((ok) => { const a = new Audio(); a.preload = "metadata"; const fim = (v) => { clearTimeout(t); ok(Number.isFinite(v) && v > 0 ? v : MAX_TRECHO_S); }, t = setTimeout(() => fim(NaN), 4000); a.onloadedmetadata = () => fim(a.duration); a.onerror = () => fim(NaN); a.src = url; });
async function escolherMusica(r) {
  const elemento = destravarAudio(); // (no toque, antes de qualquer espera)
  const sessao = mu.sessao = {}; limpaPrevia(false); mu.sessao = sessao; buscaTela(false); $("mu-enviar").disabled = true; $("mu-trecho-msg").textContent = ""; $("mu-cartao").replaceChildren(el("div", "mu-msg", "Carregando a música…"));
  try {
    const [buf, capa] = await Promise.all([baixarPrevia(r.previa), baixarCapa(r.capaGrande)]);
    if (mu.sessao !== sessao) { URL.revokeObjectURL(capa.url); return; }
    const limpo = cleanAudio(buf), audioUrl = URL.createObjectURL(new Blob([limpo.bytes], { type: limpo.mime })), total = await duracaoDoAudio(audioUrl);
    let barras; try { const dec = await decodificarAudio(limpo.bytes.buffer.slice(limpo.bytes.byteOffset, limpo.bytes.byteOffset + limpo.bytes.byteLength)); barras = barrasDeOnda(dec.canais, dec.taxa, 60, Math.min(total, MAX_TRECHO_S)); } catch { barras = barrasDeOnda([], 0, 60); } // (as ondas vêm do áudio de verdade; se o aparelho não abrir o som, barras iguais)
    if (mu.sessao !== sessao) { URL.revokeObjectURL(audioUrl); URL.revokeObjectURL(capa.url); return; }
    mu.escolhida = r; mu.audio = { bytes: limpo.bytes, mime: limpo.mime, url: audioUrl, total, barras }; mu.capa = capa;
    const j = janelaDoTrecho(total, 0, PADRAO_TRECHO_S); mu.m = { titulo: r.titulo, artista: r.artista, ini: j.ini, dur: j.dur };
    mu.card = cartaoMusica(mu.m, { capaUrl: () => capa.url, audioUrl: async () => audioUrl, elemento }); $("mu-cartao").replaceChildren(mu.card); desenharOnda(); atualizarJanela(); iniciarCabeca(); $("mu-enviar").disabled = false;
    mu.card.tocar().catch(() => {}); // já começa a tocar o trecho
  } catch { if (mu.sessao === sessao) { buscaTela(true); $("mu-msg").textContent = "Não foi possível carregar essa música. Tente outra."; } }
}
const totalDoTrecho = () => Math.min(mu.audio?.total || MAX_TRECHO_S, MAX_TRECHO_S);
function desenharOnda() { $("mu-onda").replaceChildren(...mu.audio.barras.map((h) => { const i = el("i"); i.style.height = Math.round(h * 100) + "%"; return i; })); }
function atualizarJanela() { // põe a janela (começo + duração, sempre dentro do arquivo), as sombras, as ondas "de dentro", os textos e a barra de duração de acordo
  if (!mu.audio || !mu.m) return; const t = totalDoTrecho(), j = janelaDoTrecho(mu.audio.total, mu.m.ini, mu.m.dur); mu.m.ini = j.ini; mu.m.dur = j.dur;
  const pct = (v) => `${(v / t) * 100}%`, jan = $("mu-janela"), n = mu.audio.barras.length;
  jan.style.left = pct(j.ini); jan.style.width = pct(j.dur); $("mu-sombra-e").style.width = pct(j.ini); $("mu-sombra-d").style.width = pct(Math.max(0, t - j.ini - j.dur));
  [...$("mu-onda").children].forEach((b, i) => { const x = ((i + 0.5) / n) * t; b.classList.toggle("dentro", x >= j.ini && x <= j.ini + j.dur); });
  $("mu-grip").textContent = `↔  ${mmssCurto(j.ini)} – ${mmssCurto(j.ini + j.dur)}`; $("mu-ini-txt").textContent = mmssCurto(j.ini); $("mu-dur-txt").textContent = `${j.dur} s`;
  jan.setAttribute("aria-valuemax", String(Math.max(0, Math.floor(t - j.dur)))); jan.setAttribute("aria-valuenow", String(Math.round(j.ini))); jan.setAttribute("aria-valuetext", `começa em ${mmssCurto(j.ini)}, dura ${j.dur} segundos`);
  const dur = $("mu-dur"); dur.min = String(Math.min(MIN_TRECHO_S, Math.floor(t))); dur.max = String(Math.max(1, Math.floor(t))); dur.value = String(j.dur);
  [...$("mu-regua").children].forEach((s, i) => { s.textContent = mmssCurto((t * i) / 3); });
}
function iniciarCabeca() { // a linha branca que anda dentro do trecho enquanto a prévia toca
  clearInterval(mu.rel); mu.rel = setInterval(() => { const c = $("mu-cabeca"); if (!mu.card?.classList.contains("tocando") || !mu.m) { c.hidden = true; return; } const f = Math.max(0, Math.min(1, ((mu.card.posicao?.() ?? mu.m.ini) - mu.m.ini) / mu.m.dur)); c.hidden = false; c.style.left = `calc(${f * 100}% - 1px)`; }, 60);
}
const retomarPrevia = (atraso = 350) => { clearTimeout(mu.retoma); mu.retoma = setTimeout(() => { if (mu.card && mu.m && mu.audio) mu.card.tocar().catch(() => {}); }, atraso); }; // (depois de mexer no trecho ou na duração, volta a tocar sozinha do novo começo)
const arrasto = { on: false, x0: 0, ini0: 0, larg: 1 };
$("mu-linha").addEventListener("pointerdown", (e) => {
  if (!mu.m || !mu.audio) return; const linha = $("mu-linha").getBoundingClientRect(), t = totalDoTrecho(); e.preventDefault(); clearTimeout(mu.retoma); mu.card?.parar?.();
  if (!$("mu-janela").contains(e.target)) { mu.m.ini = ((e.clientX - linha.left) / linha.width) * t - mu.m.dur / 2; atualizarJanela(); } // toque fora do trecho: ele vem para ali
  arrasto.on = true; arrasto.x0 = e.clientX; arrasto.ini0 = mu.m.ini; arrasto.larg = linha.width || 1; $("mu-janela").classList.add("arrastando"); try { $("mu-linha").setPointerCapture(e.pointerId); } catch {}
});
$("mu-linha").addEventListener("pointermove", (e) => { if (!arrasto.on || !mu.m) return; mu.m.ini = arrasto.ini0 + ((e.clientX - arrasto.x0) / arrasto.larg) * totalDoTrecho(); atualizarJanela(); });
for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) $("mu-linha").addEventListener(ev, () => { if (!arrasto.on) return; arrasto.on = false; $("mu-janela").classList.remove("arrastando"); retomarPrevia(80); });
$("mu-janela").addEventListener("keydown", (e) => { // pelo teclado: setas andam 0,5 s (Shift: 5 s), Home e End vão para as pontas
  if (!mu.m || !mu.audio) return; const passo = e.shiftKey ? 5 : 0.5, t = totalDoTrecho(); let novo = null;
  if (e.key === "ArrowLeft") novo = mu.m.ini - passo; else if (e.key === "ArrowRight") novo = mu.m.ini + passo; else if (e.key === "Home") novo = 0; else if (e.key === "End") novo = t; if (novo === null) return;
  e.preventDefault(); mu.card?.parar?.(); mu.m.ini = novo; atualizarJanela(); retomarPrevia();
});
$("mu-dur").oninput = () => { if (!mu.m) return; mu.m.dur = Number($("mu-dur").value); mu.card?.parar?.(); atualizarJanela(); retomarPrevia(); };
$("mu-fechar").onclick = () => $("musica-folha").close();
$("mu-voltar").onclick = () => { limpaPrevia(); buscaTela(true); $("mu-busca").focus(); };
$("mu-enviar").onclick = async () => {
  const peer = mu.conv; if (!peer || !mu.escolhida || !mu.audio || !mu.capa || !mu.m) return; if (active !== peer) { $("musica-folha").close(); return; }
  $("mu-enviar").disabled = true; $("mu-trecho-msg").textContent = "Enviando…"; clearTimeout(mu.retoma); mu.card?.parar?.(); const subidos = [];
  try {
    const base = `${me.id}/${peer.id}/`, pa = base + crypto.randomUUID(), pc = base + crypto.randomUUID(), audio = mu.audio, capa = mu.capa, m = { ...mu.m };
    const sa = await uploadSealed(audio.bytes, pa); subidos.push(pa); const sc = await uploadSealed(capa.bytes, pc); subidos.push(pc);
    const content = { v: 1, type: "media", kind: "musica", path: pa, key: sa.key, iv: sa.iv, mime: audio.mime, size: audio.bytes.length, capa: { path: pc, key: sc.key, iv: sc.iv, mime: "image/jpeg", size: capa.bytes.length }, titulo: m.titulo, artista: m.artista, ini: m.ini, dur: m.dur };
    const resp = replyTo; if (resp) content.re = resp;
    const row = await enviar(peer, content);
    mediaCache.set(pa, audio.url); mediaCache.set(pc, capa.url); mu.audio = mu.capa = null; // (enviados: ficam no cache de mídia, sem baixar de novo)
    if (resp) cancelarResposta(); $("musica-folha").close();
    if (peer.grupo) tocarEfeitoDaMensagem(peer, me.id, row);
    if (active === peer) { $("msgs-empty")?.remove(); addMessage(row, content, { descer: true }); if (row.quem) { const en = msgs.get(row.id); if (en) { en.quem = row.quem; setReceipt(en); } } }
  } catch (e) {
    console.warn("música:", e?.code, e?.message || e); if (subidos.length) sb.storage.from("media").remove(subidos).catch(() => {});
    $("mu-trecho-msg").textContent = sendError(e, peer); $("mu-enviar").disabled = false;
  }
};

// ---------- Fundo da conversa (pessoal, limpo de metadados e cifrado) ----------
const bgCache = new Map(), bgPath = new Map(); // peerId -> url|null / caminho no storage
function setBg(url) {
  $("messages").style.backgroundImage = url ? `linear-gradient(rgba(233,236,248,.5),rgba(233,236,248,.5)),url("${url}")` : "";
  $("messages").classList.toggle("has-bg", !!url);
}
async function applyBackground(peer) {
  if (bgCache.has(peer.id)) return;
  let url = null;
  const { data } = await sb.from("chat_backgrounds").select("*").eq("peer_id", peer.id).maybeSingle();
  if (data) {
    try {
      const c = JSON.parse(await decrypt(myKeys.privateKey, peer.public_key, data));
      url = await loadMedia(c); bgPath.set(peer.id, c.path);
    } catch {}
  }
  bgCache.set(peer.id, url);
  if (active === peer) setBg(url);
}
$("bg-btn").onclick = () => { if (active && !active.grupo) $("bgdlg").showModal(); };
$("bg-pick").onclick = () => $("bg-file").click();
$("bg-file").onchange = async () => {
  const f = $("bg-file").files[0], peer = active; $("bg-file").value = "";
  if (!f || !peer) return;
  $("bgdlg").close();
  try {
    const c = await cleanImage(f, 1600);
    const path = `${me.id}/${me.id}/bg-${crypto.randomUUID()}`;
    const sealed = await uploadSealed(c.bytes, path);
    const enc = await encrypt(myKeys.privateKey, peer.public_key, JSON.stringify({ path, key: sealed.key, iv: sealed.iv, mime: c.mime }));
    const { error } = await sb.from("chat_backgrounds").upsert({ user_id: me.id, peer_id: peer.id, ...enc, updated_at: new Date().toISOString() }, { onConflict: "user_id,peer_id" });
    if (error) throw error;
    const old = bgPath.get(peer.id); if (old) sb.storage.from("media").remove([old]);
    const url = URL.createObjectURL(new Blob([c.bytes], { type: c.mime }));
    mediaCache.set(path, url); bgPath.set(peer.id, path); bgCache.set(peer.id, url);
    if (active === peer) setBg(url);
  } catch (e) { note(niceErr(e, "Não foi possível salvar o fundo. Tente de novo.")); }
};
$("bg-clear").onclick = async () => {
  const peer = active; $("bgdlg").close(); if (!peer) return;
  await sb.from("chat_backgrounds").delete().eq("peer_id", peer.id);
  const old = bgPath.get(peer.id); if (old) sb.storage.from("media").remove([old]);
  bgPath.delete(peer.id); bgCache.set(peer.id, null); if (active === peer) setBg(null);
};
$("viewer").onclick = fecharViewer;
$("viewer").oncancel = (e) => { e.preventDefault(); fecharViewer(); }; // Esc também anima

// ---------- Botão "voltar" do celular (e do navegador) ----------
// Cada tela que se abre por cima (conversa, página de configurações, janela de pergunta, foto ampliada, menus) ganha uma entrada no histórico do navegador:
// "voltar" fecha a tela de cima em vez de sair do site. Se a tela é fechada pelo próprio app (setinha, Cancelar), a entrada é desfeita junto: nunca sobra "voltar" à toa.
const pilhaVoltar = []; let popsIgnorados = 0, marcasAdiadas = 0;
const marca = () => (popsIgnorados > 0 ? marcasAdiadas++ : history.pushState({ lacre: 1 }, "")); // (se um history.back() ainda está andando, a entrada nova espera ele terminar: senão o voltar desfaria a entrada nova)
function abrirEntrada(fechar) { marca(); const e = { fechar, ativo: true }; pilhaVoltar.push(e); return e; }
function fecharEntrada(e) { // a tela foi fechada pelo app
  if (!e.ativo) return; e.ativo = false;
  if (pilhaVoltar[pilhaVoltar.length - 1] === e) { pilhaVoltar.pop(); if (marcasAdiadas > 0) marcasAdiadas--; else { popsIgnorados++; history.back(); } } // (o popstate que isto causa não fecha mais nada)
  // se havia outra tela por cima, a entrada fica "morta" na pilha e é consumida no próximo voltar
}
addEventListener("popstate", (ev) => {
  if (popsIgnorados > 0) { popsIgnorados--; if (!popsIgnorados) for (; marcasAdiadas > 0; marcasAdiadas--) history.pushState({ lacre: 1 }, ""); return; }
  const e = pilhaVoltar.pop();
  if (e) { if (e.ativo) { e.ativo = false; e.fechar(); } return; } // (entrada "morta": a tela já tinha sido fechada pelo app; este voltar só a consome)
  if (ev.state?.lacre) history.back(); // entrada velha de antes de recarregar a página: pula até chegar no começo
});
function ligarVoltar(node, filtro, aberto, fechar) {
  let e = null;
  new MutationObserver(() => { const a = aberto(); if (a && !e) e = abrirEntrada(fechar); else if (!a && e) { const x = e; e = null; fecharEntrada(x); } }).observe(node, filtro);
}
for (const d of document.querySelectorAll("dialog")) ligarVoltar(d, { attributes: true, attributeFilter: ["open"] }, () => d.open, () => d.close()); // toda janela (páginas de configuração, perguntas, avisos, foto ampliada)
ligarVoltar($("chat"), { attributes: true, attributeFilter: ["class"] }, () => $("chat").classList.contains("in-conv"), voltarDaConversa); // a conversa aberta (no celular a lista some atrás dela)
ligarVoltar($("menu-conta"), { attributes: true, attributeFilter: ["hidden"] }, () => !$("menu-conta").hidden, () => fecharMenu(false));
ligarVoltar($("tray"), { attributes: true, attributeFilter: ["class"] }, () => $("tray").classList.contains("on"), () => bandeja(false));
ligarVoltar(document.body, { childList: true }, () => !!document.querySelector(".picker"), fecharPicker); // menu da mensagem (reagir, responder, apagar…)

start();

// Modo de diagnóstico (só com ?diag no endereço): mostra na tela o que mexe na rolagem da lista e se o tamanho dela muda, para achar o que "balança" a tela.
// Não guarda nem envia nada: as linhas ficam só na tela (e no botão "Copiar").
if (/[?&]diag\b/.test(location.search)) (() => {
  const linhas = [], t0 = performance.now(), box = document.createElement("div"), pre = document.createElement("pre"), bt = document.createElement("button");
  box.className = "diag"; bt.type = "button"; bt.textContent = "Copiar"; box.append(bt, pre); document.body.append(box);
  const log = (s) => { linhas.push(Math.round(performance.now() - t0) + " " + s); pre.textContent = linhas.slice(-16).join("\n"); };
  bt.onclick = async () => { try { await navigator.clipboard.writeText(linhas.join("\n")); bt.textContent = "Copiado (" + linhas.length + ")"; } catch { bt.textContent = "Não deu"; } };
  const onde = () => (new Error().stack || "").split("\n").slice(3, 6).map((l) => { const m = l.match(/([\w.-]+\.js)[^:]*:(\d+):\d+/); return m ? m[1] + ":" + m[2] : "?"; }).join("<");
  const d = Object.getOwnPropertyDescriptor(Element.prototype, "scrollTop");
  Object.defineProperty(Element.prototype, "scrollTop", { configurable: true, enumerable: d.enumerable, get: d.get, set(v) { if (this.id === "messages") log(`scrollTop=${Math.round(v)} (era ${Math.round(this.scrollTop)} de ${this.scrollHeight}) ${onde()}`); d.set.call(this, v); } });
  for (const nome of ["scrollTo", "scrollBy", "scrollIntoView"]) { const f = Element.prototype[nome]; Element.prototype[nome] = function (...x) { if (this.id === "messages" || this.closest?.("#messages")) log(`${nome} ${onde()}`); return f.apply(this, x); }; }
  let ult = 0, alt = 0, obs = false;
  document.addEventListener("scroll", (e) => { if (e.target?.id !== "messages") return; const t = e.target.scrollTop, dl = t - ult; ult = t; if (Math.abs(dl) >= 20) log(`rolou ${Math.round(t)} (${dl > 0 ? "+" : ""}${Math.round(dl)})`); }, true);
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.value > 0.0005) log(`mudou de lugar ${e.value.toFixed(3)} ` + (e.sources || []).slice(0, 2).map((s) => (s.node?.className || s.node?.nodeName || "?") + " " + Math.round(s.previousRect.y) + "->" + Math.round(s.currentRect.y)).join(" | ")); }).observe({ type: "layout-shift", buffered: true }); } catch {}
  const quadro = () => {
    const L = document.getElementById("messages");
    if (L) {
      if (!obs) { obs = true; new MutationObserver((ms) => { let a = 0, r = 0; for (const m of ms) { a += m.addedNodes.length; r += m.removedNodes.length; } log(`lista: +${a} -${r}`); }).observe(L, { childList: true }); }
      if (L.scrollHeight !== alt) { if (alt) log(`altura ${alt}->${L.scrollHeight}`); alt = L.scrollHeight; }
    }
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
})();
