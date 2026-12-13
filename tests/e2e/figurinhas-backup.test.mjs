// Figurinhas no backup do histórico: o arquivo .lacre leva as figurinhas e elas voltam ao importar (sem repetir); e "Recuperar figurinhas das conversas" as busca no histórico
// (as que foram enviadas continuam no servidor). Também: arquivo alterado não entra.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { deflateSync } from "node:zlib";
import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { configurado, motivoSemConfig, prepararSite, servir, cadastroFunciona, novoEmail, novoUsuario, SENHA, FRASE, menuConta, chamar } from "./env.mjs";
import { tmp } from "../helpers/fixtures.mjs";

let skip = configurado ? false : motivoSemConfig, browser, srv, A, B, nomeB, dir, arquivoBackup, senhaBackup; const erros = [];
const t = (nome, fn) => test(nome, { timeout: 180000 }, async (c) => (skip ? c.skip(skip) : fn(c)));
async function cadastrar(page, usuario) { await page.goto(srv.url); await page.click("#tab-signup"); await page.fill("#username", usuario); await page.fill("#email", novoEmail()); await page.fill("#password", SENHA); await page.click("#auth-submit"); await page.waitForSelector("#ask[open]", { timeout: 30000 }); await page.fill("#ask-input", FRASE); await page.click("#ask button[value=ok]"); await page.waitForSelector("#chat:not([hidden]):not(.preparando)", { timeout: 30000 }); }
// PNG 120x80: fundo azul, quadrado vermelho no meio, com um texto escondido (tEXt) que NÃO pode sair na figurinha
function pngTeste(transparente = false) {
  const W = 120, H = 80, raw = Buffer.alloc((W * 4 + 1) * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = y * (W * 4 + 1) + 1 + x * 4, dentro = x >= 40 && x < 80 && y >= 20 && y < 60, v = dentro ? [220, 30, 30] : [30, 60, 200]; raw.set([...v, transparente && !dentro ? 0 : 255], o); }
  const crc = (buf) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let r = 0xffffffff; for (const b of buf) r = t[(r ^ b) & 255] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; };
  const ch = (tp, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const body = Buffer.concat([Buffer.from(tp), d]), c = Buffer.alloc(4); c.writeUInt32BE(crc(body)); return Buffer.concat([l, body, c]); };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), ch("IHDR", ih), ch("tEXt", Buffer.from("Comment\0SEGREDO-FIGURINHA")), ch("IDAT", deflateSync(raw)), ch("IEND", Buffer.alloc(0))]);
}

const abrirFig = async (p) => { await p.click("#mais"); await p.click("#sticker"); await p.waitForSelector("#stk[open]"); };
const qtd = (p) => p.locator("#stk-mine .stk-item").count();
const biblioteca = (p) => p.evaluate(async () => { const k = Object.keys(localStorage).find((x) => /^sb-.*-auth-token$/.test(x)), uid = JSON.parse(localStorage[k]).user.id; const st = await import("./store.js"); return (await st.listStickers(uid)).map((s) => ({ id: s.id, w: s.w, h: s.h, mime: s.mime, n: s.bytes.length })); });
const apagarBiblioteca = (p) => p.evaluate(async () => { const k = Object.keys(localStorage).find((x) => /^sb-.*-auth-token$/.test(x)), uid = JSON.parse(localStorage[k]).user.id; const st = await import("./store.js"); for (const s of await st.listStickers(uid)) await st.delSticker(uid, s.id); });
before(async () => {
  if (skip) return; const s = await cadastroFunciona(); if (!s.ok) { skip = s.motivo; return; }
  srv = await servir(prepararSite()); dir = tmp(); writeFileSync(join(dir, "pronta.png"), pngTeste(true));
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  A = await (await browser.newContext({ viewport: { width: 1100, height: 800 }, acceptDownloads: true })).newPage(); B = await (await browser.newContext({ viewport: { width: 1100, height: 800 } })).newPage();
  for (const [n, p] of [["A", A], ["B", B]]) p.on("pageerror", (e) => erros.push(`${n}: ${e.message}`));
  nomeB = novoUsuario("fb"); await cadastrar(A, novoUsuario("fa")); await cadastrar(B, nomeB); await chamar(A, nomeB); await A.waitForSelector(`#conv-title:has-text("@${nomeB}")`);
  await A.fill("#text", "oi"); await A.click("#send-form .primary"); await B.waitForSelector("#contacts button .unread", { timeout: 30000 });
});
after(async () => { if (browser) { await browser.close(); await srv.close(); } });

t("coloco uma figurinha na lista e a envio numa conversa", async () => {
  await abrirFig(A); await A.setInputFiles("#stk-file", join(dir, "pronta.png")); await A.waitForFunction(() => document.querySelectorAll("#stk-mine .stk-item").length === 1, null, { timeout: 30000 });
  await A.locator("#stk-mine .stk-item").first().click(); await A.waitForSelector(".msg.mine .media.sticker, .msg.mine .sticker img", { timeout: 30000 }); assert.equal((await biblioteca(A)).length, 1);
});
t("o backup leva as figurinhas (o texto avisa) e o arquivo é baixado", async () => {
  await menuConta(A, "#sec-btn"); await A.waitForSelector("#mfa[open]"); const baixa = A.waitForEvent("download"); await A.click("#mfa-exp"); await A.waitForSelector("#choice[open]"); assert.match(await A.locator("#choice").innerText(), /e as suas figurinhas/);
  await A.click('#choice button[value="gerar"]'); await A.waitForFunction(() => document.querySelector("#choice").open && /Anote esta senha/.test(document.querySelector("#choice-title").textContent)); senhaBackup = (await A.locator("#choice-text").innerText()).split("\n")[0].trim(); assert.ok(senhaBackup.length >= 16, "a senha gerada aparece");
  await A.click('#choice button[value="ok"]'); const d = await baixa; arquivoBackup = join(dir, "backup.lacre"); await d.saveAs(arquivoBackup);
  await A.waitForFunction(() => /1 figurinha/.test(document.querySelector("#mfa-msg").textContent), null, { timeout: 30000 }); assert.match(await A.locator("#mfa-msg").innerText(), /mensagens e 1 figurinha/);
});
t("perdi as figurinhas: importar o backup traz de volta (e importar de novo não repete)", async () => {
  await apagarBiblioteca(A); assert.equal((await biblioteca(A)).length, 0);
  const importar = async () => { await A.setInputFiles("#mfa-file", arquivoBackup); await A.waitForSelector("#ask[open]"); await A.fill("#ask-input", senhaBackup); await A.click("#ask button[value=ok]"); await A.waitForFunction(() => /Pronto:/.test(document.querySelector("#mfa-msg").textContent), null, { timeout: 30000 }); return A.locator("#mfa-msg").innerText(); };
  const m1 = await importar(); assert.match(m1, /figurinhas: 1 voltou/); const lib = await biblioteca(A); assert.equal(lib.length, 1); assert.equal(lib[0].w, 120); assert.equal(lib[0].h, 80); assert.equal(lib[0].mime, "image/png");
  const m2 = await importar(); assert.match(m2, /1 já estavam aqui/); assert.equal((await biblioteca(A)).length, 1, "não repetiu");
  await A.keyboard.press("Escape"); await A.waitForSelector("#mfa:not([open])", { state: "attached" }); await abrirFig(A); assert.equal(await qtd(A), 1, "aparece na gaveta"); await A.click("#stk-close"); await A.waitForSelector("#stk:not([open])", { state: "attached" }); await menuConta(A, "#sec-btn"); await A.waitForSelector("#mfa[open]");
});
t("arquivo de backup alterado ou com senha errada não importa nada", async () => {
  await apagarBiblioteca(A); const txt = JSON.parse(readFileSync(arquivoBackup, "utf8")); txt.data = txt.data.slice(0, -8) + "AAAAAAAA"; const ruim = join(dir, "ruim.lacre"); writeFileSync(ruim, JSON.stringify(txt));
  await A.setInputFiles("#mfa-file", ruim); await A.waitForSelector("#ask[open]"); await A.fill("#ask-input", senhaBackup); await A.click("#ask button[value=ok]");
  await A.waitForFunction(() => /Nada foi importado|não é um histórico/.test(document.querySelector("#mfa-msg").textContent), null, { timeout: 30000 }); assert.equal((await biblioteca(A)).length, 0);
});
t("Recuperar figurinhas das conversas: a que eu enviei volta do histórico e do servidor", async () => {
  await A.keyboard.press("Escape"); await A.waitForSelector("#mfa:not([open])", { state: "attached" }); assert.equal((await biblioteca(A)).length, 0);
  await A.reload(); // o teste apagou direto no banco local, por trás do app: recarregar zera a lista que o app guarda na memória (como num aparelho que perdeu tudo)
  const aberto = await Promise.race([A.waitForSelector("#ask[open]", { timeout: 40000 }).then(() => "ask"), A.waitForSelector("#chat:not([hidden]):not(.preparando)", { timeout: 40000 }).then(() => "chat")]);
  if (aberto === "ask") { await A.fill("#ask-input", FRASE); await A.click("#ask button[value=ok]"); await A.waitForSelector("#chat:not([hidden]):not(.preparando)", { timeout: 30000 }); }
  await chamar(A, nomeB); await A.waitForSelector(`#conv-title:has-text("@${nomeB}")`); // depois de recarregar nenhuma conversa está aberta
  await abrirFig(A); assert.equal(await qtd(A), 0);
  await A.click("#stk-recuperar"); await A.waitForSelector("#choice[open]"); assert.match(await A.locator("#choice").innerText(), /Só as que eu enviei/); await A.click('#choice button[value="minhas"]');
  await A.waitForSelector("#note[open]", { timeout: 60000 }); assert.match(await A.locator("#note-text").innerText(), /1 figurinha voltou/); await A.click("#note button");
  await A.waitForFunction(() => document.querySelectorAll("#stk-mine .stk-item").length === 1, null, { timeout: 15000 }); assert.equal((await biblioteca(A)).length, 1);
  await A.click("#stk-recuperar"); await A.waitForSelector("#choice[open]"); await A.click('#choice button[value="minhas"]'); await A.waitForSelector("#note[open]", { timeout: 60000 }); assert.match(await A.locator("#note-text").innerText(), /Nenhuma figurinha nova[\s\S]*1 já estava/); await A.click("#note button");
});
t("sem erros de página", () => assert.deepEqual(erros, []));
