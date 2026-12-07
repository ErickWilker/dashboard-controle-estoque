# 📦 Dashboard de Controle de Estoque

Dashboard web para controle de estoque de produtos, feito com **HTML, CSS e JavaScript puros** — sem frameworks, sem bibliotecas e sem nenhuma dependência externa. Basta abrir o `index.html` no navegador: os dados são salvos no próprio navegador, via `localStorage`.

![Tema](https://img.shields.io/badge/tema-escuro-1a2129)
![Dependências](https://img.shields.io/badge/depend%C3%AAncias-zero-success)

> Os badges acima são apenas ilustrativos no GitHub; o projeto em si não carrega nenhum recurso externo ao ser executado.

## O problema que resolve

Pequenos comércios e equipes de logística costumam controlar o estoque em planilhas soltas, sem visão rápida de:

- quanto vale o estoque parado;
- quais produtos estão prestes a acabar;
- quanto há de cada categoria.

Este dashboard centraliza essas respostas em uma única tela: cadastro completo de produtos, indicadores automáticos, alerta visual de estoque baixo e um gráfico simples por categoria — tudo sem servidor, sem instalação e sem custo.

## Tecnologias

- **HTML5** — estrutura semântica da página
- **CSS3** — tema escuro, layout responsivo (grid/flexbox) e gráfico de barras com divs
- **JavaScript (vanilla)** — CRUD, filtros, indicadores, gráfico e persistência
- **localStorage** — armazenamento dos produtos no navegador

## Como usar (passo a passo)

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Dê um duplo clique no arquivo **`index.html`** (ou arraste-o para o navegador).
4. Na primeira abertura, 10 produtos de exemplo são carregados automaticamente.
5. Use o formulário no topo para **adicionar** um produto (nome, SKU, categoria, quantidade, estoque mínimo e preço).
6. Clique em **Editar** em qualquer linha da tabela para alterar um produto, ou em **Excluir** para removê-lo (com confirmação).
7. Use a **busca** (nome ou SKU) e o **filtro por categoria** para localizar itens.
8. Tudo o que você fizer fica salvo automaticamente no navegador — pode fechar e reabrir a página que os dados continuam lá.
9. Para voltar ao estado inicial, clique em **Restaurar dados de exemplo** no topo da página.

> Nenhum servidor é necessário. Se preferir, também funciona com extensões de "live server" do editor, mas não é obrigatório.

## Funcionalidades

- ✅ **CRUD completo de produtos** — adicionar, editar (formulário reutilizado, com modo de edição) e excluir com confirmação
- ✅ **Validação do formulário** — campos obrigatórios, números válidos e bloqueio de SKU duplicado
- ✅ **Busca por texto** — por nome ou SKU, em tempo real
- ✅ **Filtro por categoria** — Periféricos, Monitores, Armazenamento, Áudio, Rede e Acessórios
- ✅ **Alerta de estoque baixo** — quando a quantidade é menor ou igual ao estoque mínimo: linha da tabela destacada, badge "Estoque baixo" e card de alerta com a lista dos produtos
- ✅ **Cards de indicadores** — total de produtos/itens, valor total em estoque (formatado em R$ pt-BR) e quantidade de itens em alerta
- ✅ **Gráfico de barras** — quantidade de itens por categoria, com largura proporcional
- ✅ **Persistência em `localStorage`** — dados mantidos entre sessões
- ✅ **Dados de exemplo** — 10 produtos realistas na primeira abertura + botão para restaurar
- ✅ **Design responsivo em tema escuro** — utilizável em celular, tablet e desktop

## 🎬 Roteiro de demonstração (para recrutadores)

1. **Abra o `index.html`** — o dashboard carrega com 10 produtos de exemplo, indicadores calculados e 4 itens já em alerta de estoque baixo (linhas destacadas em vermelho).
2. **Cadastre um produto novo** no formulário — ele aparece na tabela na hora, e os cards de indicadores e o gráfico são recalculados automaticamente.
3. **Edite a quantidade** de um produto para um valor abaixo do mínimo — a linha ganha o destaque de alerta e o card de alerta é atualizado.
4. **Busque por "SSD"** e depois filtre pela categoria **Monitores** — a tabela responde em tempo real, sem recarregar a página.
5. **Feche e reabra a página** — todos os dados continuam salvos (persistência em `localStorage`). Para zerar, use o botão **Restaurar dados de exemplo**.

## Estrutura de arquivos

```
dashboard-controle-estoque/
├── index.html   # Estrutura da página (indicadores, formulário, tabela e gráfico)
├── style.css    # Tema escuro, layout responsivo e estilos do gráfico de barras
├── script.js    # CRUD, busca/filtros, indicadores, gráfico e localStorage
├── README.md    # Esta documentação
└── .gitignore   # Arquivos de SO/editor ignorados pelo Git
```

## Autor

**Erick Wilker** — desenvolvedor júnior (Uberaba/MG)
GitHub: [github.com/ErickWilker](https://github.com/ErickWilker)

---

_Este projeto foi desenvolvido com apoio de ferramentas de IA, com revisão e validação do código (sintaxe do JavaScript verificada e referências entre HTML, CSS e JS conferidas)._
