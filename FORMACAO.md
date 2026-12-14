# Formação em Terapia Capilar (`/formacao-terapia-capilar/`)

Página de venda da formação, com pré-inscrição. A pessoa preenche o formulário, o lead vai para o n8n, e a equipe Belnic chama no WhatsApp para confirmar a vaga e combinar o pagamento.

Código: `src/pages/formacao-terapia-capilar.mjs`. As fotos foram recortadas dos carrosséis do Instagram (@belnicoficial, turma 2026) e estão em `src/assets/img/formacao/`. Na foto da placa de reconhecimento, o nome da aluna foi desfocado.

## Configuração (`src/site.mjs` → `formacao`)

| Campo | Para que serve |
|---|---|
| `turma` | Ano da turma (aparece no selo, nos títulos e no `form_id`) |
| `inicio`, `fim` | Data e hora de início e fim (dados estruturados do curso para o Google) |
| `datasTexto`, `datasCurto` | Como as datas aparecem nos textos ("14, 15 e 16 de março de 2027") e nos destaques ("14, 15 e 16/03") |
| `horario` | "8h30 às 17h30" |
| `local`, `cidade` | Cidade como aparece na página ("Dois Irmãos/RS") e só o nome dela, para os dados estruturados |
| `endereco` | "Rua Santa Helena, 423". Vira link para o Google Maps. Vazio = a página diz que o endereço é enviado na confirmação |
| `docente` | Quem conduz |
| `preco`, `parcelas`, `descontoVista` | Ficam guardados só como referência (R$ 2.457,90 em 10x; 10% à vista). **Desde 14/12/2026 o valor não aparece no site**: nem na página, nem no FAQ, nem nos dados estruturados, nem no llms.txt. O comercial informa o valor no WhatsApp depois da pré-inscrição |
| `endpoint` | Webhook do n8n que recebe a pré-inscrição |

O conteúdo aparece **por tema, sem dia nem horário**, a pedido da Belnic: a ordem muda conforme a dinâmica da turma, e um assunto pode passar de um dia para outro. Os 8 temas ficam no topo do arquivo da página (`modulos`). Para uma nova turma, troque as datas e os temas.

**Formulário no topo (14/12/2026).** A pré-inscrição fica no topo da página, ao lado do título no computador e logo abaixo dele no celular (âncora `#inscricao`). Os CTAs do meio da página sobem até ele: "Quero saber mais", "Quero mais informações" e "Quero fazer minha pré-inscrição". O fim da página tem um bloco com tudo o que está incluso, as datas e o WhatsApp.

## Webhook (n8n)

Hoje a pré-inscrição usa **o mesmo webhook da Green Week** (`/webhook/greenweek`). O lead chega com os mesmos campos (veja [GREENWEEK.md](GREENWEEK.md)) e é separado por:

- `origem` = `site_formacao_terapia_capilar_2027`
- `pagina` = `https://belniccosmeticos.com/formacao-terapia-capilar/`

**Configurado em 03/12/2026** no workflow `[BELNIC] GreenWeek` do n8n: depois da planilha (a mesma para os dois), o nó **IF "Formação ou Green Week?"** confere se `origem` começa com `site_formacao`.
- **Sim** → nó **"E-mail Formação"**, com assunto "🎓 Novo Lead - Formação em Terapia Capilar - {nome}", cabeçalho "Belnic · Formação em Terapia Capilar" e mensagem de WhatsApp sobre a pré-inscrição.
- **Não** (Green Week e lista de espera) → nó **"Send an Email"**, o e-mail original da Green Week, sem mudança.

Testado com dois leads de teste ("TESTE Claude (apagar)"), um de cada origem: cada um seguiu o caminho certo.

No formulário da formação, o campo `perfil` tem outras opções: Cabeleireiro(a), Dono(a) de salão, Terapeuta capilar, Esteticista, Profissional autônomo(a), Estudante da área e Outro.

## Eventos (GA4 e GTM)

| Evento | Quando dispara |
|---|---|
| `formacao_inicio_cadastro` | A pessoa clica no primeiro campo do formulário (uma vez) |
| `lead_formacao` | Pré-inscrição preenchida corretamente **e** recebida pelo webhook (não marque como principal) |
| `generate_lead` | No mesmo momento, com `lead_source` = `formacao_terapia_capilar`. É o **evento principal** no GA4 (o mesmo da Green Week; separe pelo `lead_source`/`form_id`) |
| `formacao_erro_envio` | O envio falhou |

No GTM, para o Pixel da Meta contar a pré-inscrição como **Lead**, troque o acionador da tag `02 | Meta Pixel - Lead` para o evento `generate_lead` (vale para a Green Week e para a formação).

Também valem os eventos gerais do site: `contato_whatsapp`, `scroll_50`, `scroll_100` e `secao_vista`.
