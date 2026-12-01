// Versões Story (1080x1920) dos 4 cards de anúncio da Formação em Terapia Capilar Belnic.
// Área segura: 100px livres em cima e 350px embaixo (conteúdo entre y=100 e y=1570).
// Sem valor; o CTA aponta para o botão "Saiba mais" do Meta.
//   node cards/formacao-stories.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/site.mjs';
import { logoHorizontal, simbolo } from '../src/layout.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const b64 = (arq) => readFileSync(join(raiz, arq)).toString('base64');
const img = (nome) => `data:image/webp;base64,${b64(`src/assets/img/formacao/${nome}.webp`)}`;
const f = site.formacao;

const icone = {
  data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  local: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  certificado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="m9 13.5-1.5 7 4.5-2.5 4.5 2.5-1.5-7"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
};

const base = `
@font-face { font-family: Playfair; src: url(data:font/woff2;base64,${b64('src/assets/fonts/playfair.woff2')}) format('woff2'); font-weight: 400 700; }
@font-face { font-family: Playfair; font-style: italic; src: url(data:font/woff2;base64,${b64('src/assets/fonts/playfair-italic.woff2')}) format('woff2'); font-weight: 400 700; }
@font-face { font-family: Jost; src: url(data:font/woff2;base64,${b64('src/assets/fonts/jost.woff2')}) format('woff2'); font-weight: 300 700; }
:root { --verde: #667B68; --escuro: #46574A; --profundo: #2F3B32; --areia: #D5CDBF; --creme: #F7F4EE; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1080px; height: 1920px; overflow: hidden; }
body { position: relative; font-family: Jost, sans-serif; }
.logo { position: absolute; left: 72px; top: 140px; width: 220px; }
.logo svg { width: 100%; height: auto; display: block; }
.selo { display: inline-block; font-weight: 500; font-size: 20px; letter-spacing: .16em; text-transform: uppercase; padding: 12px 22px; border-radius: 999px; }
h1 { font-family: Playfair, serif; font-weight: 500; line-height: 1.05; }
.sub { font-size: 30px; line-height: 1.42; font-weight: 300; }
.cta { position: absolute; left: 72px; right: 72px; top: 1430px; height: 130px; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 0 26px 0 42px; border-radius: 999px; }
.cta b { font-weight: 500; font-size: 36px; }
.cta span { display: block; font-size: 22px; margin-top: 2px; }
.cta i { font-style: normal; display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 80px; border-radius: 50%; font-size: 38px; flex: none; }
.chips { display: flex; gap: 12px; flex-wrap: wrap; }
.chips span { display: inline-flex; align-items: center; gap: 10px; font-size: 25px; font-weight: 500; padding: 14px 22px; border-radius: 999px; }
.chips svg { width: 28px; height: 28px; }
`;
const cta = (claro) => `<div class="cta" style="background:${claro ? 'var(--profundo)' : 'var(--areia)'};color:${claro ? '#fff' : 'var(--profundo)'}">
  <div><b>Clique em “Saiba mais”</b><span style="color:${claro ? '#C9D3CB' : 'var(--escuro)'}">e garanta sua pré-inscrição na turma ${f.turma}</span></div>
  <i style="background:${claro ? 'var(--areia)' : 'var(--profundo)'};color:${claro ? 'var(--profundo)' : '#fff'}">↓</i></div>`;
const chipsPadrao = (extra) => `<span>${icone.data}${f.datasCurto}</span><span>${icone.local}${f.cidade}/RS</span><span>${icone.certificado}${extra}</span>`;

const stories = {
  // 01 — Daia com a maquete
  'formacao-story-01': `
<style>
body { background: var(--profundo); color: #fff; }
.folha { position: absolute; right: -140px; top: 600px; width: 500px; color: var(--verde); opacity: .18; }
.logo { color: #fff; }
.texto { position: absolute; left: 72px; right: 72px; top: 240px; }
.selo { background: var(--areia); color: var(--profundo); }
h1 { margin-top: 30px; font-size: 86px; color: #fff; }
h1 em { color: var(--areia); }
.sub { margin-top: 24px; color: #D3DCD5; }
.sub strong { color: #fff; font-weight: 500; }
.arco { position: absolute; left: 50%; transform: translateX(-50%); top: 680px; width: 600px; height: 560px; border: 2px solid var(--areia); border-radius: 300px 300px 34px 34px; opacity: .5; }
.foto { position: absolute; left: 50%; transform: translateX(-50%); top: 700px; width: 560px; height: 520px; border-radius: 280px 280px 26px 26px; overflow: hidden; box-shadow: 0 30px 60px rgb(0 0 0 / .35); }
.foto img { width: 100%; height: 100%; object-fit: cover; object-position: center 45%; }
.legenda { position: absolute; left: 50%; transform: translateX(-50%); top: 1190px; text-align: center; width: 470px; background: rgb(47 59 50 / .88); border: 1px solid rgb(213 205 191 / .35); border-radius: 18px; padding: 14px 22px; }
.legenda small { display: block; font-size: 17px; letter-spacing: .16em; text-transform: uppercase; color: var(--areia); }
.legenda b { font-weight: 500; font-size: 28px; }
.legenda span { display: block; font-size: 20px; color: #C9D3CB; }
.chips { position: absolute; left: 72px; right: 72px; top: 1335px; justify-content: center; }
.chips span { background: rgb(255 255 255 / .07); border: 1px solid rgb(255 255 255 / .16); color: #fff; }
.chips svg { color: var(--areia); }
</style>
<span class="folha">${simbolo}</span>
<div class="logo">${logoHorizontal}</div>
<div class="texto">
  <span class="selo">Turma ${f.turma} · Inscrições abertas</span>
  <h1>Formação em Terapia Capilar <em>Belnic</em></h1>
  <p class="sub"><strong>3 dias intensivos</strong> de teoria e prática: avaliação, tricoscopia, queda, patologias, eletroterapia e protocolos.</p>
</div>
<div class="arco"></div>
<div class="foto"><img src="${img('daia-maquete')}" alt=""></div>
<div class="legenda"><small>Com</small><b>${f.docente}</b><span>+5.000 profissionais formados</span></div>
<div class="chips">${chipsPadrao('Certificado, jaleco e placa')}</div>
${cta(false)}`,

  // 02 — claro: novo serviço do salão
  'formacao-story-02': `
<style>
body { background: var(--creme); color: var(--profundo); }
.folha { position: absolute; right: -120px; top: 130px; width: 420px; color: var(--areia); opacity: .55; }
.logo { color: var(--profundo); }
.texto { position: absolute; left: 72px; right: 72px; top: 240px; }
.selo { background: var(--profundo); color: var(--areia); }
h1 { margin-top: 28px; font-size: 84px; color: var(--profundo); }
h1 em { color: var(--verde); }
.sub { margin-top: 22px; color: #55605A; font-weight: 400; }
.chips { position: absolute; left: 72px; right: 72px; top: 630px; }
.chips span { border: 1.5px solid var(--areia); color: var(--profundo); }
.chips svg { color: var(--verde); }
.foto { position: absolute; left: 72px; right: 72px; top: 725px; height: 455px; border-radius: 28px; overflow: hidden; box-shadow: 0 24px 48px rgb(47 59 50 / .18); }
.foto img { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; }
.lista { position: absolute; left: 72px; right: 72px; top: 1205px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; list-style: none; }
.lista li { display: flex; align-items: center; gap: 14px; font-size: 25px; font-weight: 500; padding: 16px 20px; border-radius: 18px; background: #fff; border: 1px solid #E4DDD2; }
.lista svg { width: 32px; height: 32px; flex: none; color: #fff; background: var(--verde); border-radius: 50%; padding: 5px; }
</style>
<span class="folha">${simbolo}</span>
<div class="logo">${logoHorizontal}</div>
<div class="texto">
  <span class="selo">Formação em Terapia Capilar</span>
  <h1>Terapia capilar é o <em>novo serviço</em> do seu salão</h1>
  <p class="sub">Aprenda a avaliar o couro cabeludo, montar protocolos e vender tratamentos em 3 dias de teoria e prática.</p>
</div>
<div class="chips">${chipsPadrao('Certificado')}</div>
<div class="foto"><img src="${img('daia-palco')}" alt=""></div>
<ul class="lista">
  <li>${icone.check}Avaliação e tricoscopia</li>
  <li>${icone.check}Queda e crescimento</li>
  <li>${icone.check}Eletroterapia na prática</li>
  <li>${icone.check}Precificação e venda</li>
</ul>
${cta(true)}`,

  // 03 — prova social: turma 2026
  'formacao-story-03': `
<style>
body { background: var(--profundo); color: #fff; }
.foto { position: absolute; left: 0; right: 0; top: 100px; height: 820px; overflow: hidden; }
.foto img { width: 100%; height: 100%; object-fit: cover; object-position: center 60%; }
.foto::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgb(47 59 50 / .6) 0%, rgb(47 59 50 / 0) 22%, rgb(47 59 50 / 0) 60%, var(--profundo) 100%); }
.logo { color: #fff; z-index: 2; }
.selo-foto { position: absolute; right: 72px; top: 138px; z-index: 2; background: rgb(47 59 50 / .8); color: var(--areia); border: 1px solid rgb(213 205 191 / .4); }
.texto { position: absolute; left: 72px; right: 72px; top: 850px; }
h1 { font-size: 88px; color: #fff; }
h1 em { color: var(--areia); }
.sub { margin-top: 26px; color: #D3DCD5; }
.sub strong { color: #fff; font-weight: 500; }
.chips { position: absolute; left: 72px; right: 72px; top: 1270px; }
.chips span { background: rgb(255 255 255 / .07); border: 1px solid rgb(255 255 255 / .16); color: #fff; }
.chips svg { color: var(--areia); }
</style>
<div class="foto"><img src="${img('turma-2026-completa')}" alt=""></div>
<div class="logo">${logoHorizontal}</div>
<span class="selo selo-foto">Turma 2026</span>
<div class="texto">
  <h1>A próxima turma<br><em>pode ser a sua.</em></h1>
  <p class="sub">Formação em Terapia Capilar Belnic com <strong>${f.docente}</strong>, que já formou <strong>mais de 5.000 profissionais</strong>. Inscrições abertas para a turma ${f.turma}.</p>
</div>
<div class="chips">${chipsPadrao('Certificado, jaleco e placa')}</div>
${cta(false)}`,

  // 04 — conteúdo dos 3 dias
  'formacao-story-04': `
<style>
body { background: var(--profundo); color: #fff; }
.folha { position: absolute; left: -130px; top: 700px; width: 460px; color: var(--verde); opacity: .16; }
.logo { color: #fff; }
.foto { position: absolute; right: 72px; top: 120px; width: 270px; height: 270px; border-radius: 50%; overflow: hidden; border: 4px solid var(--areia); }
.foto img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 22%; transform: scale(1.12); transform-origin: 50% 30%; }
.texto { position: absolute; left: 72px; right: 72px; top: 430px; }
.selo { background: var(--areia); color: var(--profundo); }
h1 { margin-top: 26px; font-size: 86px; color: #fff; }
h1 em { color: var(--areia); }
.grade { position: absolute; left: 72px; right: 72px; top: 720px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; list-style: none; counter-reset: n; }
.grade li { counter-increment: n; display: grid; grid-template-columns: auto 1fr; gap: 16px; align-items: baseline; min-height: 158px; padding: 24px; border-radius: 20px; background: rgb(255 255 255 / .06); border: 1px solid rgb(255 255 255 / .13); }
.grade li::before { content: counter(n, decimal-leading-zero); font-weight: 500; font-size: 28px; color: var(--areia); }
.grade b { display: block; font-weight: 500; font-size: 29px; }
.grade span { display: block; font-size: 22px; color: #C9D3CB; margin-top: 6px; line-height: 1.35; }
.rodape-info { position: absolute; left: 72px; right: 72px; top: 1290px; font-size: 25px; color: #C9D3CB; }
.rodape-info strong { color: #fff; font-weight: 500; }
</style>
<span class="folha">${simbolo}</span>
<div class="logo">${logoHorizontal}</div>
<div class="foto"><img src="${img('daia-maquete')}" alt=""></div>
<div class="texto">
  <span class="selo">Turma ${f.turma} · ${f.datasCurto}</span>
  <h1>O que você aprende em <em>3 dias</em></h1>
</div>
<ol class="grade">
  <li><div><b>Fundamentos</b><span>Anatomia e fisiologia do fio e do couro cabeludo</span></div></li>
  <li><div><b>Avaliação capilar</b><span>Anamnese, tricoscopia e leitura do couro cabeludo</span></div></li>
  <li><div><b>Queda e alopecias</b><span>Tipos de queda e fatores sistêmicos</span></div></li>
  <li><div><b>Patologias</b><span>Dermatite, caspa, oleosidade e foliculite</span></div></li>
  <li><div><b>Eletroterapia</b><span>Ozônio, alta-frequência, laser e LEDs</span></div></li>
  <li><div><b>Protocolos e vendas</b><span>Crescimento, home care e precificação</span></div></li>
</ol>
<p class="rodape-info">Com <strong>${f.docente}</strong> · ${f.cidade}/RS · Certificado, jaleco e placa</p>
${cta(false)}`,
};

for (const [nome, corpo] of Object.entries(stories)) {
  const saida = join(aqui, nome);
  writeFileSync(`${saida}.html`, `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>${base}</style></head><body>${corpo}</body></html>`);
  execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1080,1920', '--virtual-time-budget=3000', `--screenshot=${saida}.png`, `file://${saida}.html`,
  ], { stdio: 'ignore' });
  console.log(`✓ ${nome}.png`);
}
