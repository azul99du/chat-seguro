// Dados deste aparelho: o Lacre pede ao navegador para protegê-los (armazenamento persistente), mostra se está ligado em Armazenamento, mostra o backup do histórico
// e avisa UMA vez quando um aparelho novo entra na conta sem o histórico antigo (o aparelho mais antigo não recebe esse aviso).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { configurado, motivoSemConfig, prepararSite, servir, cadastroFunciona, novoEmail, novoUsuario, SENHA, FRASE, menuConta, compartilhaCodigo, permitirNovo } from "./env.mjs";

let skip = configurado ? false : motivoSemConfig, browser, srv, P, A1, A2, emailA; const erros = [];
const t = (nome, fn) => test(nome, { timeout: 240000 }, async (c) => (skip ? c.skip(skip) : fn(c)));
const pronto = "#chat:not([hidden]):not(.preparando)";
const vigiar = (n, p) => { p.on("pageerror", (e) => erros.push(`${n}: ${e.message}`)); return p; };
before(async () => {
  if (skip) return; const s = await cadastroFunciona(); if (!s.ok) { skip = s.motivo; return; }
  srv = await servir(prepararSite()); browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined }); emailA = novoEmail();
});
after(async () => { if (browser) { await browser.close(); await srv.close(); } });

t("o Lacre pede proteção ao navegador sozinho; Armazenamento mostra 'Não garantida', o botão pede de novo e vira 'Ativa' quando o navegador aceita", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 800 } }); P = vigiar("P", await ctx.newPage());
  await P.addInitScript(() => { window.__persist = false; window.__concede = false; window.__pedidos = 0; Object.defineProperty(navigator, "storage", { configurable: true, value: { persisted: async () => window.__persist, persist: async () => { window.__pedidos++; if (window.__concede) window.__persist = true; return window.__persist; } } }); });
  await P.goto(srv.url); await P.click("#tab-signup"); await P.fill("#username", novoUsuario("pd")); await P.fill("#email", novoEmail()); await P.fill("#password", SENHA); await P.click("#auth-submit");
  await P.waitForSelector("#ask[open]", { timeout: 30000 }); await P.fill("#ask-input", FRASE); await P.click("#ask button[value=ok]"); await P.waitForSelector(pronto, { timeout: 30000 });
  await P.waitForFunction(() => window.__pedidos >= 1, null, { timeout: 15000 }); // pediu sozinho ao abrir
  await menuConta(P, "#arm-btn"); await P.waitForSelector("#armaz[open]");
  await P.waitForFunction(() => document.querySelector("#arm-prot-t").textContent === "Não garantida", null, { timeout: 10000 }); assert.match(await P.locator("#arm-prot-txt").innerText(), /pode apagar os dados do Lacre/); assert.equal(await P.locator("#arm-prot-pedir").isVisible(), true);
  const antes = await P.evaluate(() => window.__pedidos); await P.click("#arm-prot-pedir"); await P.waitForFunction((n) => window.__pedidos > n, antes); await P.waitForFunction(() => /decidiu não proteger/.test(document.querySelector("#arm-msg").textContent), null, { timeout: 10000 });
  await P.evaluate(() => { window.__concede = true; }); await P.click("#arm-prot-pedir"); await P.waitForFunction(() => document.querySelector("#arm-prot-t").textContent === "Ativa", null, { timeout: 10000 });
  assert.equal(await P.locator("#arm-prot-pedir").isHidden(), true); assert.match(await P.locator("#arm-msg").innerText(), /vai proteger os dados/);
});
t("backup do histórico: 'Nunca foi feito' e depois a data (feito hoje)", async () => {
  assert.match(await P.locator("#arm-bk-txt").innerText(), /Nunca foi feito/); assert.equal(await P.locator("#arm-bk-fazer").isVisible(), true);
  await P.evaluate(() => { const k = Object.keys(localStorage).find((x) => x.startsWith("lacre:eu:")); localStorage.setItem("lacre:backup:" + k.slice("lacre:eu:".length), String(Date.now())); });
  await P.keyboard.press("Escape"); await P.waitForSelector("#armaz:not([open])", { state: "attached" }); await menuConta(P, "#arm-btn"); await P.waitForFunction(() => /Feito hoje/.test(document.querySelector("#arm-bk-txt").textContent), null, { timeout: 10000 });
});
t("aparelho novo na conta: aparece o aviso (uma vez só); o aparelho mais antigo não recebe", async () => {
  const novo = async (n) => { const c = await browser.newContext({ viewport: { width: 1100, height: 800 } }); return { c, p: vigiar(n, await c.newPage()) }; };
  const a1 = await novo("A1"); A1 = a1.p; await A1.goto(srv.url); await A1.click("#tab-signup"); await A1.fill("#username", novoUsuario("na")); await A1.fill("#email", emailA); await A1.fill("#password", SENHA); await A1.click("#auth-submit");
  await A1.waitForSelector("#ask[open]", { timeout: 30000 }); await A1.fill("#ask-input", FRASE); await A1.click("#ask button[value=ok]"); await A1.waitForSelector(pronto, { timeout: 30000 }); await A1.waitForTimeout(5000);
  assert.equal(await A1.locator("#aviso-novo").isVisible(), false, "o primeiro aparelho (sem nada a trazer) não recebe aviso");
  const a2 = await novo("A2"); A2 = a2.p; await compartilhaCodigo(a2.c, A1); await A2.goto(srv.url); await A2.fill("#email", emailA); await A2.fill("#password", SENHA); await A2.click("#auth-submit");
  await A2.waitForSelector("#ask[open]", { timeout: 30000 }); await A2.fill("#ask-input", FRASE); await A2.click("#ask button[value=ok]"); await A2.waitForSelector("#espera:not([hidden])", { timeout: 30000 });
  await permitirNovo(A1);
  await A2.waitForSelector("#aviso-novo:not([hidden])", { timeout: 60000 }); assert.equal(await A2.locator("#choice").evaluate((d) => d.open), false, "é uma faixa, não uma janela que trava a tela"); await A2.click("#aviso-novo"); await A2.waitForSelector("#choice[open]"); const txt = await A2.locator("#choice").innerText();
  assert.match(txt, /não tem o histórico antigo/i); assert.match(txt, /Exportar histórico[\s\S]*Importar histórico/); assert.match(txt, /conversas de antes de agora NÃO aparecem aqui/);
  await A2.click('#choice button:has-text("Entendi")'); await A2.waitForSelector("#choice:not([open])", { state: "attached" });
  await A2.reload(); await A2.waitForSelector(pronto, { timeout: 30000 }); await A2.waitForTimeout(6000); assert.equal(await A2.locator("#aviso-novo").isVisible(), false, "avisou uma vez só");
  await A1.reload(); await A1.waitForSelector(pronto, { timeout: 30000 }); await A1.waitForTimeout(6000); assert.equal(await A1.locator("#aviso-novo").isVisible(), false, "o aparelho mais antigo nunca recebe esse aviso");
});
t("sem erros de página", () => assert.deepEqual(erros, []));
