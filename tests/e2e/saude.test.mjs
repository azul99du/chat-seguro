// Saúde da conta: uma tela com o anel (X/Y em ordem) e uma linha por item (backup, proteção dos dados, 2 passos, frase-senha, aparelhos), cada pendência com o seu botão.
// O item do menu da conta avisa quando falta algo. Tudo é conferido neste aparelho.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { configurado, motivoSemConfig, prepararSite, servir, cadastroFunciona, novoEmail, novoUsuario, SENHA, FRASE, menuConta, chamar } from "./env.mjs";

let skip = configurado ? false : motivoSemConfig, browser, srv, A, B, nomeB; const erros = [];
const t = (nome, fn) => test(nome, { timeout: 180000 }, async (c) => (skip ? c.skip(skip) : fn(c)));
const pronto = "#chat:not([hidden]):not(.preparando)";
async function cadastrar(page, usuario) { await page.goto(srv.url); await page.click("#tab-signup"); await page.fill("#username", usuario); await page.fill("#email", novoEmail()); await page.fill("#password", SENHA); await page.click("#auth-submit"); await page.waitForSelector("#ask[open]", { timeout: 30000 }); await page.fill("#ask-input", FRASE); await page.click("#ask button[value=ok]"); await page.waitForSelector(pronto, { timeout: 30000 }); }
const ORDEM = ["backup", "protecao", "2fa", "frase", "aparelhos"], linha = (id) => A.locator("#saude-lista .saude-linha").nth(ORDEM.indexOf(id)); // (a linha existe mesmo sem botão: item em ordem não tem ação)
const abrir = async () => { await menuConta(A, "#saude-btn"); await A.waitForSelector("#saude[open]"); await A.waitForFunction(() => document.querySelector("#saude-num").textContent !== "…", null, { timeout: 20000 }); };
const fechar = async () => { await A.keyboard.press("Escape"); await A.waitForSelector("#saude:not([open])", { state: "attached" }); };
before(async () => {
  if (skip) return; const s = await cadastroFunciona(); if (!s.ok) { skip = s.motivo; return; }
  srv = await servir(prepararSite()); browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  A = await (await browser.newContext({ viewport: { width: 1100, height: 800 } })).newPage(); B = await (await browser.newContext({ viewport: { width: 1100, height: 800 } })).newPage();
  for (const [n, p] of [["A", A], ["B", B]]) p.on("pageerror", (e) => erros.push(`${n}: ${e.message}`));
  await A.addInitScript(() => { window.__persist = false; window.__concede = false; Object.defineProperty(navigator, "storage", { configurable: true, value: { persisted: async () => window.__persist, persist: async () => { if (window.__concede) window.__persist = true; return window.__persist; } } }); });
  nomeB = novoUsuario("sb"); await cadastrar(A, novoUsuario("sa")); await cadastrar(B, nomeB); await chamar(A, nomeB); await A.waitForSelector(`#conv-title:has-text("@${nomeB}")`);
  await A.fill("#text", "oi"); await A.click("#send-form .primary"); await B.waitForSelector("#contacts button .unread", { timeout: 30000 });
});
after(async () => { if (browser) { await browser.close(); await srv.close(); } });

t("conta nova: o menu avisa o que falta e a tela mostra o anel e as 5 linhas", async () => {
  await A.click("#eu-foto"); await A.waitForSelector("#menu-conta:not([hidden])"); await A.waitForFunction(() => /faltam 3 passos/.test(document.querySelector("#saude-aviso").textContent), null, { timeout: 15000 }); // backup, proteção e 2 passos
  await A.click("#saude-btn"); await A.waitForSelector("#saude[open]"); await A.waitForFunction(() => document.querySelector("#saude-num").textContent === "2/5", null, { timeout: 20000 });
  assert.match(await A.locator("#saude-frase").innerText(), /Faltam 3 passos/); assert.equal(await A.locator("#saude-lista .saude-linha").count(), 5);
  assert.deepEqual(await A.locator("#saude-lista .saude-tx b").allInnerTexts(), ["Backup do histórico", "Proteção dos dados", "Verificação em dois passos", "Frase-senha", "Aparelhos conectados"]);
  assert.match(await linha("backup").innerText(), /Nunca foi feito/); assert.match(await linha("frase").innerText(), /Definida e com backup da chave/); assert.match(await linha("aparelhos").innerText(), /nenhum esperando permissão/);
  assert.equal(await A.locator("#saude-anel").evaluate((e) => e.classList.contains("ok")), false);
});
t("proteção dos dados: Pedir sem o navegador aceitar avisa; depois que aceita vira em ordem", async () => {
  await linha("protecao").locator("button").click(); await A.waitForSelector("#note[open]"); assert.match(await A.locator("#note-text").innerText(), /decidiu não proteger/); await A.click("#note button");
  assert.equal(await A.locator("#saude-num").innerText(), "2/5");
  await A.evaluate(() => { window.__concede = true; }); await linha("protecao").locator("button").click(); await A.waitForFunction(() => document.querySelector("#saude-num").textContent === "3/5", null, { timeout: 15000 });
  assert.equal(await linha("protecao").locator("button").count(), 0); assert.match(await A.locator("#saude-frase").innerText(), /Faltam 2 passos/);
});
t("backup: depois de feito (hoje) o item fica em ordem; o menu passa a avisar só o que sobra", async () => {
  await A.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.startsWith("lacre:eu:")); localStorage.setItem("lacre:backup:" + k.slice("lacre:eu:".length), String(Date.now())); });
  await fechar(); await abrir(); await A.waitForFunction(() => document.querySelector("#saude-num").textContent === "4/5", null, { timeout: 15000 });
  assert.match(await linha("aparelhos").innerText(), /aparelho/); assert.equal(await A.locator('#saude-lista [data-acao="backup"]').count(), 0);
  assert.match(await A.locator("#saude-frase").innerText(), /Falta só um passo/); await fechar(); await A.click("#eu-foto"); await A.waitForSelector("#menu-conta:not([hidden])"); await A.waitForFunction(() => /falta 1 passo/.test(document.querySelector("#saude-aviso").textContent)); await A.keyboard.press("Escape");
});
t("os botões levam ao lugar certo: Ativar abre a Segurança e Ver abre os aparelhos", async () => {
  await abrir(); await linha("2fa").locator("button").click(); await A.waitForSelector("#mfa[open]"); assert.equal(await A.locator("#saude").evaluate((d) => d.open), false); await A.keyboard.press("Escape"); await A.waitForSelector("#mfa:not([open])", { state: "attached" });
  await abrir(); await linha("aparelhos").locator("button").click(); await A.waitForSelector("#aparelhos[open]"); await A.keyboard.press("Escape"); await A.waitForSelector("#aparelhos:not([open])", { state: "attached" });
});
t("sem erros de página", () => assert.deepEqual(erros, []));
