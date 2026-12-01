// Card de Instagram (1080x1350) da Formação em Terapia Capilar Belnic.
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
const parcela = (Math.round((f.preco / f.parcelas) * 100) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
const pct = Math.round((f.descontoVista || 0) * 100);
const vista = (Math.round(f.preco * (1 - (f.descontoVista || 0)) * 100) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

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
.folha { position: absolute; left: -150px; bottom: 170px; width: 620px; color: var(--verde); opacity: .22; }
.foto { position: absolute; right: 64px; top: 150px; width: 470px; height: 660px; border-radius: 235px 235px 28px 28px; overflow: hidden; box-shadow: 0 30px 60px rgb(0 0 0 / .35); }
.foto img { width: 100%; height: 100%; object-fit: cover; object-position: center 18%; }
.arco { position: absolute; right: 44px; top: 130px; width: 510px; height: 700px; border: 2px solid var(--areia); border-radius: 255px 255px 36px 36px; opacity: .55; }
.foto-legenda { position: absolute; right: 100px; top: 668px; background: rgb(47 59 50 / .88); border: 1px solid rgb(213 205 191 / .35); border-radius: 18px; padding: 16px 22px; width: 398px; }
.foto-legenda small { display: block; font-size: 17px; letter-spacing: .16em; text-transform: uppercase; color: var(--areia); }
.foto-legenda b { font-weight: 500; font-size: 27px; color: #fff; }
.foto-legenda span { display: block; font-size: 19px; color: #C9D3CB; margin-top: 2px; }
.logo { position: absolute; left: 72px; top: 64px; width: 210px; color: #fff; }
.logo svg { width: 100%; height: auto; display: block; }
.texto { position: absolute; left: 72px; top: 190px; width: 460px; }
.selo { display: inline-block; font-weight: 500; font-size: 18px; letter-spacing: .16em; text-transform: uppercase; color: var(--profundo); background: var(--areia); padding: 11px 20px; border-radius: 999px; }
h1 { margin-top: 34px; font-family: Playfair, serif; font-weight: 500; font-size: 78px; line-height: 1.05; color: #fff; }
h1 em { color: var(--areia); }
.sub { margin-top: 26px; font-size: 27px; line-height: 1.4; color: #D3DCD5; font-weight: 300; }
.sub strong { color: #fff; font-weight: 500; }
.info { position: absolute; left: 72px; top: 905px; right: 72px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.info div { display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 18px; background: rgb(255 255 255 / .06); border: 1px solid rgb(255 255 255 / .14); }
.info svg { width: 34px; height: 34px; flex: none; color: var(--areia); }
.info small { display: block; font-size: 15px; letter-spacing: .14em; text-transform: uppercase; color: #AEBBB1; }
.info b { display: block; font-weight: 500; font-size: 24px; color: #fff; line-height: 1.2; }
.rodape { position: absolute; left: 0; right: 0; bottom: 0; height: 260px; background: var(--areia); color: var(--profundo); display: flex; align-items: center; justify-content: space-between; padding: 0 72px; }
.preco small { display: block; font-size: 19px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: #46574A; }
.preco b { display: block; font-weight: 500; font-size: 76px; line-height: 1.05; letter-spacing: -.01em; }
.preco span { display: flex; align-items: center; gap: 12px; font-size: 24px; color: #46574A; margin-top: 6px; }
.preco i { font-style: normal; font-weight: 600; font-size: 17px; letter-spacing: .08em; text-transform: uppercase; color: #fff; background: var(--verde); padding: 6px 14px; border-radius: 999px; }
.cta { text-align: right; }
.cta div { display: inline-block; background: var(--profundo); color: #fff; font-weight: 500; font-size: 30px; padding: 24px 40px; border-radius: 999px; }
.cta small { display: block; margin-top: 14px; font-size: 20px; color: #46574A; }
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

  <div class="rodape">
    <div class="preco">
      <small>Em até ${f.parcelas}x de</small>
      <b>R$ ${parcela}</b>
      ${pct ? `<span>ou R$ ${vista} à vista <i>${pct}% off</i></span>` : ''}
    </div>
    <div class="cta"><div>Pré-inscrição no link da bio</div><small>belniccosmeticos.com/formacao-terapia-capilar</small></div>
  </div>
</body></html>`;

const saida = join(aqui, 'formacao-card-01');
writeFileSync(`${saida}.html`, html);
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1080,1350', '--virtual-time-budget=3000', `--screenshot=${saida}.png`, `file://${saida}.html`,
], { stdio: 'ignore' });
console.log(`✓ ${saida}.png`);
