# Revisão do projeto — 12/10/2026

## Estrutura e nomes

As 22 páginas têm referências locais e âncoras válidas. Pages contém HTML, Styles os estilos compartilhados e específicos, Scripts as interações, Assets os bundles compilados, e Images/Sounds as mídias. As quatro páginas de personagens estão concluídas. Os 16 colossos usam aberturas ScrollHero separadas dos retratos Cinematic.

Mantidos Colosso1.html a Colosso16.html e mapa.html para preservar URLs existentes. Personagens.css e PersonagensTemas.css distinguem estrutura e temas. Prompts e referências visuais foram preservados como documentação útil para ajustes, mesmo sem serem carregados pelo site.

## Limpeza e correções

- Removidos references/map-source.html e references/wander-source.html: cópias HTML de pesquisa antigas, sem referências no projeto.
- Removido tools/serve-repository.cjs: servidor redundante. O servidor documentado é tools/serve.cjs.
- Removida a pasta vazia Images/Emon, deixada por uma tentativa de download. A página reutiliza a captura existente de Dormin e Emon.
- Corrigidos os tipos MIME de PNG, JPG, JPEG e SVG no servidor local.
- A auditoria de links agora inclui data-link e os destinos das âncoras.
- Atualizados README e documentação React para refletir as páginas e artes atuais.

## Verificações

Auditorias locais sem erros e sem mídias órfãs em Images/Sounds. TypeScript e Vite compilam com sucesso. Vite emite avisos da dependência Framer Motion sobre diretivas use client ignoradas no bundle IIFE; a compilação termina normalmente.

56 URLs externas verificadas: 42 responderam HTTP 200; 14 responderam HTTP 403. Nenhum HTTP 404. Os 403 impedem confirmar automaticamente a disponibilidade para uma pessoa no navegador; não comprovam que a página foi removida. Os endereços foram preservados e registrados em audits/external-links.json.

Esta revisão valida estrutura, referências e compilação; não certifica todos os estados visuais e interações em todos os navegadores.

## Revisão de conclusão — 29/11/2026

Escopo: funcionamento local do projeto para portfólio; sem publicação ou hospedagem.

Correções:
- Proteção contra o aparecimento inicial de spoilers antes da execução dos scripts, nas 16 fichas, quatro personagens, Home e mapa. Se a inicialização falhar, a página mantém o conteúdo oculto e oferece tentar novamente.
- A abertura React aguarda a proteção e só solicita suas imagens quando a ficha está liberada.
- Preferência de spoilers lida antes do progresso, preservando a proteção quando o JSON do progresso estiver inválido.
- Busca do mapa reconhece sugestões de colossos protegidos e colecionáveis pelo número. Filtros que impediam visualizar o resultado são ajustados ao localizá-lo.
- Auditoria estrutural retorna erro ao detectar problemas. `node tools/check.cjs` (ou `pnpm check`) reúne as verificações locais e os testes da proteção inicial.

Validação realizada:
- TypeScript e build Vite aprovados; permanecem os avisos conhecidos de diretivas `use client` da dependência.
- 23 páginas e 610 referências da auditoria estrutural sem erros; auditoria de links sem mídias órfãs.
- Acesso direto às 16 fichas com proteção ativa em viewport de 360 × 800: títulos neutros, bloqueio visível, nenhuma imagem da abertura React criada antes da liberação e nenhum transbordamento horizontal.
- Registrar e desfazer a vitória de Malus libera e bloqueia a ficha; progresso de teste desfeito.
- Quatro personagens com seções protegidas, galeria de Wander pulando a imagem protegida, fechamento por Esc e retorno do foco.
- 23 páginas em viewport de 320 × 740 sem transbordamento horizontal; nenhuma imagem já concluída com erro na inspeção. Isso não equivale a uma inspeção visual de cada trecho nem a um teste em aparelho físico.
- Busca por “Moeda 77” abre a orientação e o vídeo em 40:30; sugestão “Colosso não revelado · Colosso 02” abre o resultado correto sem revelar o nome.

Limitação factual ainda aberta: posições exatas das moedas 77–79 em F8 não confirmadas. O mapa informa que são aproximadas e oferece o vídeo de cada percurso. Não há certificação de precisão integral das coordenadas nem de compatibilidade com todos os aparelhos.
