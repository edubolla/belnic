// Card de anúncio (Meta) 1080x1350 da Formação em Terapia Capilar Belnic, sem valor.
// O CTA aponta para o botão "Saiba mais" que o Meta coloca abaixo do criativo.
// Área segura: 135px livres em cima e embaixo (todo o conteúdo entre y=135 e y=1215).
// Gera o HTML com fontes, logo e foto embutidos e o Chrome (headless) transforma em PNG:
//   node cards/formacao-card-01.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/site.mjs';
import { logoHorizontal, simbolo } from '../src/layout.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..');
const b64 = (arq) => readFileSync(join(raiz, arq)).toString('base64');
const f = site.formacao;

const icone = {
  data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  local: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  certificado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="m9 13.5-1.5 7 4.5-2.5 4.5 2.5-1.5-7"/></svg>',
};

const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<style>
@font-face { font-family: Playfair; src: url(data:font/woff2;base64,${b64('src/assets/fonts/playfair.woff2')}) format('woff2'); font-weight: 400 700; }
@font-face { font-family: Playfair; font-style: italic; src: url(data:font/woff2;base64,${b64('src/assets/fonts/playfair-italic.woff2')}) format('woff2'); font-weight: 400 700; }
@font-face { font-family: Jost; src: url(data:font/woff2;base64,${b64('src/assets/fonts/jost.woff2')}) format('woff2'); font-weight: 300 700; }
:root { --verde: #667B68; --profundo: #2F3B32; --areia: #D5CDBF; --creme: #F7F4EE; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1080px; height: 1350px; overflow: hidden; }
body { position: relative; background: var(--profundo); color: #E9EEE9; font-family: Jost, sans-serif; }
.folha { position: absolute; left: -110px; top: 440px; width: 440px; color: var(--verde); opacity: .2; }
/* Área segura: 135px livres em cima e embaixo (o conteúdo fica entre y=135 e y=1215) */
.logo { position: absolute; left: 72px; top: 170px; width: 200px; color: #fff; }
.logo svg { width: 100%; height: auto; display: block; }
.arco { position: absolute; right: 54px; top: 165px; width: 470px; height: 640px; border: 2px solid var(--areia); border-radius: 235px 235px 34px 34px; opacity: .55; }
.foto { position: absolute; right: 74px; top: 185px; width: 430px; height: 600px; border-radius: 215px 215px 26px 26px; overflow: hidden; box-shadow: 0 30px 60px rgb(0 0 0 / .35); }
.foto img { width: 100%; height: 100%; object-fit: cover; object-position: center 18%; }
.foto-legenda { position: absolute; right: 104px; top: 650px; background: rgb(47 59 50 / .88); border: 1px solid rgb(213 205 191 / .35); border-radius: 18px; padding: 14px 20px; width: 370px; }
.foto-legenda small { display: block; font-size: 16px; letter-spacing: .16em; text-transform: uppercase; color: var(--areia); }
.foto-legenda b { font-weight: 500; font-size: 26px; color: #fff; }
.foto-legenda span { display: block; font-size: 18px; color: #C9D3CB; margin-top: 2px; }
.texto { position: absolute; left: 72px; top: 265px; width: 470px; }
.selo { display: inline-block; font-weight: 500; font-size: 17px; letter-spacing: .16em; text-transform: uppercase; color: var(--profundo); background: var(--areia); padding: 10px 18px; border-radius: 999px; }
h1 { margin-top: 28px; font-family: Playfair, serif; font-weight: 500; font-size: 72px; line-height: 1.05; color: #fff; }
h1 em { color: var(--areia); }
.sub { margin-top: 22px; font-size: 25px; line-height: 1.4; color: #D3DCD5; font-weight: 300; }
.sub strong { color: #fff; font-weight: 500; }
.info { position: absolute; left: 72px; top: 850px; right: 72px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.info div { display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 18px; background: rgb(255 255 255 / .06); border: 1px solid rgb(255 255 255 / .14); }
.info svg { width: 34px; height: 34px; flex: none; color: var(--areia); }
.info small { display: block; font-size: 15px; letter-spacing: .14em; text-transform: uppercase; color: #AEBBB1; }
.info b { display: block; font-weight: 500; font-size: 24px; color: #fff; line-height: 1.2; }
.cta { position: absolute; left: 72px; right: 72px; top: 1030px; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 22px 22px 22px 36px; border-radius: 999px; background: var(--areia); color: var(--profundo); }
.cta b { font-weight: 500; font-size: 30px; }
.cta span { font-size: 19px; color: #46574A; }
.cta i { font-style: normal; display: inline-flex; align-items: center; justify-content: center; width: 70px; height: 70px; border-radius: 50%; background: var(--profundo); color: #fff; font-size: 34px; flex: none; }
</style></head>
<body>
  <span class="folha">${simbolo}</span>
  <div class="logo">${logoHorizontal}</div>
  <div class="arco"></div>
  <div class="foto"><img src="data:image/webp;base64,${b64('src/assets/img/formacao/daia-maquete.webp')}" alt=""></div>
  <div class="foto-legenda"><small>Com</small><b>${f.docente}</b><span>+5.000 profissionais formados</span></div>

  <div class="texto">
    <span class="selo">Turma ${f.turma} · Inscrições abertas</span>
    <h1>Formação em Terapia Capilar <em>Belnic</em></h1>
    <p class="sub"><strong>3 dias intensivos</strong> de teoria e prática: avaliação, tricoscopia, queda, patologias, eletroterapia e protocolos.</p>
  </div>

  <div class="info">
    <div>${icone.data}<span><small>Datas</small><b>${f.datasCurto}</b></span></div>
    <div>${icone.local}<span><small>Local</small><b>${f.cidade}/RS</b></span></div>
    <div>${icone.certificado}<span><small>Ganhe</small><b>Certificado, jaleco e placa</b></span></div>
  </div>

  <div class="cta"><div><b>Clique em “Saiba mais”</b><br><span>e garanta sua pré-inscrição na turma ${f.turma}</span></div><i>↓</i></div>
</body></html>`;

const saida = join(aqui, 'formacao-card-01');
writeFileSync(`${saida}.html`, html);
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1080,1350', '--virtual-time-budget=3000', `--screenshot=${saida}.png`, `file://${saida}.html`,
], { stdio: 'ignore' });
console.log(`✓ ${saida}.png`);
