<div align="center">

<img src="docs/assets/repository-banner.svg" alt="Project Colossus — uma jornada pelas Terras Proibidas" width="100%">

**Um tributo interativo a Shadow of the Colossus.**

Explore os colossos, acompanhe sua jornada e descubra as Terras Proibidas no seu ritmo.

[A experiência](#a-experiência) · [Executar localmente](#executar-localmente) · [Tecnologias](#tecnologias) · [Contribuições e créditos](#contribuições-e-créditos)

![Projeto de fã](https://img.shields.io/badge/PROJETO-DE_F%C3%83-35483e?style=flat-square)
![Colossos](https://img.shields.io/badge/COLOSSOS-16-b4a583?style=flat-square)
![Moedas](https://img.shields.io/badge/MOEDAS-79-5296a0?style=flat-square)
![Idioma](https://img.shields.io/badge/IDIOMA-PT--BR-35483e?style=flat-square)

</div>

---

## A experiência

**Project Colossus** é um projeto pessoal de portfólio que transforma o universo do jogo em uma experiência de exploração na web. A direção visual combina ruínas, sombras, tipografia clássica e o brilho azul dos sigilos, com identidades próprias para os personagens.

| Explore | O que você encontra |
| :--- | :--- |
| **Os 16 colossos** | Fichas individuais, aberturas animadas pela rolagem, galerias ampliáveis e navegação entre encontros. |
| **As Terras Proibidas** | Mapa com zoom, arraste, tela cheia, filtros e pontos de interesse. |
| **Os colecionáveis** | Frutas, lagartos, mini templos e 79 moedas com links para os trechos do guia em vídeo. |
| **Sua jornada** | Registro de vitórias e colecionáveis salvo neste navegador, integrado às fichas e ao mapa. |
| **O mistério** | Modo sem spoilers para colossos ainda não derrotados e trechos da história dos personagens. |
| **Os personagens** | Páginas de Wander, Mono, Dormin e Lorde Emon com temas visuais próprios. |

<details>
<summary><strong>Ver uma arte do projeto — contém a aparência do primeiro colosso</strong></summary>

<br>
<img src="Images/Colossos/Valus/ValusScrollHero.webp" alt="Interpretação artística de Valus nas Terras Proibidas" width="100%">

*Arte gerada por IA utilizada na abertura da ficha de Valus. Não é uma captura oficial nem uma imagem da interface do site.*

</details>

## Executar localmente

Requer **Node.js 22.12 ou superior**. O projeto foi pensado para demonstração local e não depende de conta, backend ou banco de dados.

```sh
git clone https://github.com/Luismonx1/Project-Colossus.git
cd Project-Colossus
node tools/serve.cjs
```

Abra **http://127.0.0.1:8765/Pages/HomePage.html**. Os arquivos compilados já estão no repositório; não é necessário instalar dependências para essa primeira navegação.

### Desenvolver e compilar

O gerenciador usado pelo projeto é **pnpm**, com lockfile versionado.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm run build
corepack pnpm run dev
```

Após alterar o código React ou `Styles/immersive.css`, execute o build novamente. Para recompilar continuamente, use `corepack pnpm exec vite build --watch` em outro terminal.

<details>
<summary><strong>Testar no celular pela mesma rede</strong></summary>

```sh
corepack pnpm exec vite --host 0.0.0.0 --port 5500
```

Com o computador e o celular na mesma rede local, abra no celular **http://IP-DO-COMPUTADOR:5500**, usando o endereço mostrado pelo Vite. Use `http://`, mantenha o servidor em execução e confira se o firewall permite a conexão na rede privada.

</details>

## Tecnologias

| Camada | Ferramentas |
| :--- | :--- |
| Páginas e interações | HTML, CSS e JavaScript |
| Aberturas dos colossos | React, TypeScript e Framer Motion |
| Estilos da experiência React | Tailwind CSS v4, sem preflight e com prefixo `tw:` |
| Compilação | Vite |
| Imagens | WebP, miniaturas e Sharp nas ferramentas de otimização |
| Progresso | `localStorage` do navegador |
| Verificações | Scripts Node.js para referências, colecionáveis, fichas e proteção inicial contra spoilers |

O React é usado nas aberturas animadas das fichas. As demais páginas mantêm a estrutura estática e os scripts próprios do projeto.

## Estrutura do repositório

```text
Project-Colossus/
├── Pages/          Páginas dos colossos, personagens, mapa e créditos
├── Styles/         Estilos compartilhados e temas
├── Scripts/        Interações, dados do mapa e modo sem spoilers
├── src/            Código React, componentes e utilitários
├── Assets/         JavaScript e CSS compilados
├── Images/         Imagens e miniaturas utilizadas no site
├── Sounds/         Recursos de áudio
├── tools/          Servidor local, auditorias e manutenção
├── references/     Referências visuais e documentação das artes
└── docs/           Documentação técnica, auditorias e apresentação
```

Os nomes `Colosso1.html` a `Colosso16.html` seguem a ordem dos encontros e preservam os endereços existentes. Prompts e referências são documentação de produção, não mídias órfãs.

## Qualidade e limites conhecidos

```sh
node tools/check.cjs
corepack pnpm run build
```

As verificações cobrem referências locais, âncoras, associações das moedas, estrutura das fichas e proteção inicial contra spoilers. Complementam a revisão visual e os testes de navegação; não certificam todos os aparelhos ou todas as coordenadas do mapa.

- Layout adaptado para computador e celular, com navegação por teclado, foco nas galerias e suporte a movimento reduzido.
- Progresso salvo apenas no navegador utilizado, sem sincronização entre dispositivos.
- As posições das moedas **77–79 em F8 permanecem aproximadas**, identificadas dessa forma no mapa e acompanhadas de vídeos de orientação.
- O mapa-base foi editado com IA para remover marcadores; não é uma textura oficial sem alterações.

[Configuração React](docs/REACT-SETUP.md) · [Referências do mapa](docs/MAP-COLLECTIBLES.md) · [Histórico de revisão](docs/PROJECT-REVIEW.md) · [Auditoria de links externos](docs/audits/external-links.json)

## Contribuições e créditos

| Participação | Responsabilidade |
| :--- | :--- |
| **[Luís · Luismonx1](https://github.com/Luismonx1)** | Concepção, direção do projeto, escolhas visuais, revisão e testes. |
| **OpenAI Codex · assistência de IA** | Apoio à implementação, organização do código, documentação, investigação de problemas e verificações, sob orientação de Luís. |

O projeto utiliza capturas do jogo, referências externas, artes geradas por IA e imagens editadas com IA. As telas de derrota foram editadas para remover elementos da interface a partir de referências do jogo. Essas categorias são discriminadas na [página de créditos e fontes](Pages/Creditos.html) e na documentação de produção.

**Projeto de fã, sem afiliação oficial.** Shadow of the Colossus e seus personagens pertencem aos respectivos titulares. Créditos do jogo original ao Team Ico e à Sony Computer Entertainment; do remake, à Bluepoint Games e à Sony Interactive Entertainment. As imagens e demais materiais de terceiros não recebem uma nova licença por estarem neste repositório.

---

<div align="center">
<sub>Dezesseis encontros. Uma jornada pelas Terras Proibidas.</sub>
</div>
