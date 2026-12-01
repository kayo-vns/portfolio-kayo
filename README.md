# Kayo Vinicius · Portfólio

Portfólio acadêmico de Kayo Vinicius, estudante de Ciência da Computação na CESAR School. O destaque é o SentinelaLog, desenvolvido pelo Grupo 07 na disciplina de Fundamentos de Programação.

## Como abrir

Abra `dist/index.html` em um navegador. As páginas usam HTML, CSS e JavaScript e funcionam sem instalação.

## Páginas

- `dist/index.html` apresenta Kayo e destaca o SentinelaLog.
- `dist/projetos.html` descreve o projeto coletivo, o módulo de acessos implementado por Kayo e as regras de classificação de risco.
- `dist/sobre.html` reúne formação, tecnologias e links de contato.

A documentação original do Grupo 07 acompanha o projeto em `dist/assets/sentinelalog.pdf`.

## Navegação e interação

A navegação funciona em telas pequenas e grandes. A página de projetos contém um simulador local, em JavaScript, com três condições independentes. Uma falha isolada ou um horário incomum gera o nível suspeito. A combinação das duas condições ou uma origem bloqueada gera o nível crítico. Os controles usam dados fictícios.

## Publicação no GitHub Pages

Em um repositório público com este histórico, envie a pasta do site para a branch de publicação usando `git subtree push --prefix dist origin gh-pages`. Em **Settings → Pages**, selecione **Deploy from a branch**, a branch **gh-pages** e a pasta **/(root)**. Os links do site são relativos para funcionar também em um subdiretório.
