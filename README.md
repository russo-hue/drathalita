# Dra. Thalita Pereira · Fisioterapia domiciliar

**Prévia local para avaliação.** A nova versão está na branch `redesign/thalita-site` do clone em `C:\Projetos\LPThalita\drathalita`. A versão anterior continua na branch `master`. Os arquivos recebidos estão na pasta principal `C:\Projetos\LPThalita`. A prévia não foi publicada.

## O que mudou

| Versão anterior | Nova versão |
| --- | --- |
| Next.js, React e Tailwind em exportação estática | Astro, HTML estático, CSS e JavaScript de interação, com a mesma hospedagem GitHub Pages |
| A mesma ilustração no início e na apresentação profissional | Composições independentes para a abertura e para o Sobre Mim, prontas para receber dois retratos |
| Ênfase em eliminação da dor e benefícios repetidos em vários blocos | Textos voltados a movimento, avaliação, autonomia e acompanhamento, com expectativas proporcionais |
| Lista de áreas, explicação do atendimento e FAQ de seis questões | Situações do cotidiano, seis áreas com contato, percurso em quatro etapas e onze perguntas |
| Instagram de exemplo | Exibição condicional de Instagram, formações, certificados e depoimentos autorizados |
| SEO básico e contato pelo WhatsApp | URL canônica de produção, metadados sociais, dados estruturados, sitemap, política de privacidade e medição opcional por consentimento |

### Referência e identidade visual

A Psicologia Vitta usa uma abertura dividida entre texto e retrato, tipografia Fredoka e Nunito, alto contraste entre faixas, recortes arredondados e ornamentos junto à foto. No celular, texto e mídia passam para uma coluna. A página começa pela identificação com situações concretas, intercala explicação e apresentação pessoal e fecha com etapas, FAQ e contato. O cabeçalho observado ficou no início da página, o destaque do retrato tem um pulso discreto e a imagem principal tem prioridade de carregamento. A página também inclui imagens com carregamento adiado, tags sociais, URL canônica, JSON-LD e um contêiner Google Tag Manager. A inspeção pública não confirma o resultado da mensuração. [Psicologia Vitta](https://psicologiavitta.com.br/)

Para a Thalita, a composição usa verde e dourado da marca, o símbolo oficial, Newsreader e DM Sans locais e a ilustração de atendimento já existente. O cabeçalho acompanha a rolagem. As animações de entrada são ativadas ao chegar à seção e respeitam as configurações do dispositivo. Os contatos aparecem na abertura, nas áreas, na chamada final e após rolar além do botão principal.

### Escolha técnica

Astro gera HTML completo para indexação e seções modulares para manutenção. A página não precisa de servidor de aplicação, banco de dados, React no navegador ou plugins. HTML e CSS puros também atenderiam o site, mas a geração a partir de dados facilita atualizar FAQ, certificados e áreas e evita repetir as mesmas informações. O Next.js já suportava exportação estática e continua sendo uma opção para um projeto React mais amplo. WordPress acrescentaria um painel editorial e também exigiria manutenção e hospedagem compatíveis. O GitHub Pages atual comporta o build estático sem contratação adicional. [Documentação do Astro para GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)

## Abrir e editar

Use Node.js **22.23.4 ou superior**. No PowerShell, execute os comandos abaixo.

```powershell
Set-Location C:\Projetos\LPThalita\drathalita
git switch redesign/thalita-site
npm.cmd ci
npm.cmd run dev -- --port 4322
```

Para ver o carrossel na mesma prévia do site, use $env:TRAINING_PREVIEW = '1' em PowerShell antes do build local. Abra [o carrossel na porta 4321](http://127.0.0.1:4321/drathalita/#formacao). O desenvolvimento mostra formações de exemplo enquanto os registros reais estiverem vazios. A compilação de produção omite esses exemplos.

| Caminho no repositório | Conteúdo |
| --- | --- |
| `src/config/site.ts` | Nome, CREFITO, WhatsApp, mensagem inicial, Instagram, bairros, duração, preços, fotos, cursos e depoimentos |
| `src/config/content.ts` | Textos da página, áreas, etapas, FAQ e exemplos do carrossel |
| `src/config/measurement.ts` | Controle de ativação, IDs do GTM, GA4, Google Ads, Meta, token do Search Console e UTMs autorizadas |
| `src/pages/` | Landing page, política de privacidade, robots.txt e sitemap |
| `src/components/`, `src/layouts/` | Cabeçalho, rodapé, CTA, retratos, carrossel e estrutura comum |
| `src/styles/site.css`, `src/scripts/` | Identidade, comportamento responsivo, animações e consentimento |
| `public/media/` | Imagens otimizadas, favicon e imagem de compartilhamento |
| `referencias/versao-anterior/` | Arquivos da versão anterior preservados fora da pasta pública |
| `.github/workflows/deploy.yml` | Compilação e publicação do diretório `dist/` no GitHub Pages |

### Fotografias

- **Abertura.** Coloque um retrato vertical real em `public/media/retrato-hero.webp`. Em `site.photos.hero`, use `{ src: 'media/retrato-hero.webp', alt: 'Retrato da fisioterapeuta Thalita Pereira' }`.
- **Sobre Mim.** Coloque uma segunda imagem em `public/media/retrato-sobre.webp`. Cadastre o caminho em `site.photos.about`, com texto alternativo adequado à foto.
- Priorize WebP ou AVIF. Os espaços aceitam enquadramento por `position`, por exemplo `'center 30%'`. Para fotografia recortada com transparência, use `fit: 'contain'`, se o enquadramento ficar melhor. Revise as duas fotos em telas estreitas e largas. Com os campos vazios, a abertura usa a ilustração existente e a apresentação usa o símbolo da marca.

### Formações e certificados

Acrescente cada registro confirmado ao array `site.training`. Os campos obrigatórios são `title`, `institution`, `category` e `group`. Use `academic` para formação acadêmica e `continuing` para cursos complementares. Todos aparecem no mesmo carrossel na ordem cadastrada. São opcionais `year`, `hours`, `description`, `logo` e `certificate`.

Se houver autorização, coloque logotipos em `public/media/instituicoes/` e imagens de certificados em `public/media/certificados/`. Cadastre o caminho relativo a `public/`. Confira a legibilidade, apague dados pessoais desnecessários de forma permanente e revise os metadados antes de adicionar os arquivos ao Git. O link de certificado abre a imagem ampliada e também funciona como link comum sem JavaScript. O carrossel usa setas, indicadores, teclado e rolagem horizontal por toque. `trainingAutoplayMs` fica em `0`. Um intervalo a partir de `4000` oferece reprodução manual com botão de pausa. Com movimento reduzido, a reprodução fica indisponível.

### Informações pendentes

- Dois retratos reais e autorizados.
- Formação, instituição, categoria, ano e carga horária, conforme o que houver comprovado. Certificados e logos são opcionais.
- Instagram oficial. O endereço da versão anterior era de exemplo.
- Bairros e cidades adicionais, duração das sessões, valores e regra de encaminhamento, se a profissional quiser divulgá-los.
- Comprovação e validação de escopo para psicomotricidade e ABA. A reabilitação após AVC está descrita dentro do atendimento neurofuncional. A recuperação de acidentes e fraturas é citada como contexto para avaliação.
- Caso haja interesse em depoimentos, cadastre apenas conteúdo autorizado e revisado conforme o CREFITO/COFFITO. O componente está desligado. Valide também a política de privacidade com a Thalita antes da publicação. [Código de Ética do COFFITO](https://www.coffito.gov.br/nsite/?p=3188) · [Resolução COFFITO 532/2021](https://www.coffito.gov.br/nsite/?cat=14&s=Resolu%C3%A7%C3%A3o+COFFITO+n%C2%BA+532%2F2021)

## Google, Meta e privacidade

A ligação com o WhatsApp funciona independentemente das plataformas. A configuração inicial não carrega tags nem grava consentimento. Com um ID oficial do GTM e `enabled: true`, o site oferece aceite e recusa e só carrega o contêiner depois do aceite. O site libera apenas consentimento de análise. O consentimento para armazenamento publicitário, dados de anúncios e personalização permanece negado. Os eventos preparados são `whatsapp_click` e `contact_click`, com posição genérica e, se houver correspondência exata com uma UTM neutra aprovada, um código de campanha. O código do site não encaminha a mensagem do WhatsApp, a URL do botão ou termos livres das UTMs. [Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais) · [Consent Mode básico](https://developers.google.com/tag-platform/security/concepts/consent-mode)

1. **Search Console.** Crie a propriedade de prefixo `https://russo-hue.github.io/drathalita/`, preencha `searchConsoleVerification` com o conteúdo da meta tag e, após autorização da publicação, envie `https://russo-hue.github.io/drathalita/sitemap.xml`. O `robots.txt` da pasta do projeto serve como artefato de configuração e apontamento para o sitemap. Para controlar o rastreamento do host inteiro, o arquivo precisa estar na raiz do domínio. [Verificação do Search Console](https://support.google.com/webmasters/answer/9008080)
2. **GA4 e Google Ads.** Registre os IDs oficiais em `measurement.ts`. Configure o destino e o gatilho pelo nome do evento no contêiner oficial, pois os campos GA4 e Ads do projeto são referências de configuração. Revise a coleta automática de páginas, cliques externos, URL e referenciador completos e parâmetros pessoais. Desative coleta automática incompatível, sinais do Google, remarketing, correspondência aprimorada e tags fora do consentimento. Verifique as requisições do contêiner com aceite, recusa e revogação antes de usar eventos em uma campanha. Só importe uma conversão para o Google Ads se o evento genérico e seu uso forem permitidos e aprovados. Clique de contato é um indicador de intenção, não uma consulta marcada. [Política do Google Ads sobre saúde](https://support.google.com/adspolicy/answer/16701855)
3. **Meta Ads.** É possível usar UTMs neutras e acompanhar cliques no Gerenciador de Anúncios sem instalar Pixel. O campo `metaPixelId` é reservado para eventual integração, sem carregador no site. Antes de considerar um Pixel ou API de Conversões, verifique a categoria e as restrições da fonte no Gerenciador de Eventos, os dados gerados automaticamente e a admissibilidade do evento. Não envie dados de saúde, conteúdo de mensagens, URL com informações pessoais ou listas de pacientes e não crie públicos de remarketing a partir das condições atendidas. [Requisitos da Meta sobre dados](https://business.secure.facebook.com/business/data-privacy/compliance)

## Publicação após aprovação

Para reproduzir o caminho real do GitHub Pages no computador:

```powershell
$env:PUBLIC_BASE_PATH = '/drathalita'
npm.cmd run check
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1 --port 4321
```

Abra [a compilação local](http://127.0.0.1:4321/drathalita/). Após a aprovação, envie a branch de trabalho ao GitHub e abra um PR para `master`. Para futuras páginas de campanha, crie rotas em `src/pages/atendimento/` e inclua apenas as URLs canônicas publicadas no sitemap. O workflow publica após o merge nessa branch, com o Pages configurado para GitHub Actions. Verifique a página, os links, as rotas e a publicação no painel Actions. Para restaurar o conteúdo anterior depois de uma publicação, reverta o commit do merge e deixe o workflow publicar novamente. O último commit da versão anterior é `7122425`. Se for adotado outro domínio, ajuste `origin`, `productionPath` e `PUBLIC_BASE_PATH` juntos.

## Verificação

Lighthouse 13.9.0, Chrome em modo headless, na build estática local com o caminho de produção. Auditorias de 17/12/2026. Perfil mobile padrão com limitação simulada e perfil desktop padrão.

| Execução | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 100 | 100 | 100 | 100 | 0,47 s | 0,0042 | 0 ms |
| Mobile 1 | 93 | 100 | 100 | 100 | 0,76 s | 0,0011 | 316 ms |
| Mobile 2 | 90 | 100 | 100 | 100 | 1,12 s | 0,0023 | 420 ms |
| Mobile 3 | 85 | 100 | 100 | 100 | 0,76 s | 0,0023 | 606 ms |

No perfil mobile, a mediana de desempenho foi **90**, com variação de 85 a 93. As metas de LCP e CLS foram atingidas em todas as execuções. O TBT é uma métrica de laboratório. A medição de INP depende de dados de campo após publicação.

- `npm run check` e `npm run build` passaram. A compilação gerou a página inicial, a página de privacidade, o sitemap e o robots.txt.
- A verificação da compilação confirmou 15 destinos internos, 15 links para o WhatsApp oficial e 11 perguntas. O build inicial não inclui registros demonstrativos, depoimentos ou tags de medição.
- No Chromium, foram inspecionadas larguras de celular, tablet, notebook e desktop. O menu e as âncoras, os acordeões, a página de privacidade e as setas, o teclado e os indicadores do carrossel foram exercitados. A prévia final abriu sem erros no console. A checagem do WhatsApp validou destino e mensagem, sem enviar uma conversa.
- O comportamento em aparelhos físicos Android e iPhone e nos navegadores internos do Instagram e Facebook fica para validação em dispositivo. O modal de certificados aguarda um arquivo autorizado e as tags de terceiros aguardam IDs oficiais e revisão do contêiner.
- A auditoria npm sinalizou alertas moderados na cadeia de processamento de SVG da compilação do Astro. A hospedagem entrega somente os arquivos estáticos gerados pelo build.
