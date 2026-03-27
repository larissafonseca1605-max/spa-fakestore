# Fake Store SPA - JavaScript Vanilla

Este projeto consiste em uma **Single Page Application (SPA)** desenvolvida integralmente em **JavaScript Vanilla**, sem a utilização de frameworks ou bibliotecas externas. A aplicação consome dados da **Fake Store API** para apresentar um catálogo de produtos dinâmico e interativo.

## Funcionalidades Principais

A aplicação oferece uma experiência de navegação fluida, permitindo que o usuário visualize produtos, gerencie favoritos e personalize a interface.

| Funcionalidade | Descrição |
| :--- | :--- |
| **Catálogo de Produtos** | Listagem dinâmica de itens consumidos via Fetch API. |
| **Sistema de Favoritos** | Permite favoritar produtos com persistência no `localStorage`. |
| **Filtros Avançados** | Busca por nome e filtragem por categoria em tempo real. |
| **Tema Personalizado** | Alternância entre modo claro e escuro com salvamento de preferência. |
| **Navegação SPA** | Troca de seções (Produtos/Favoritos) sem recarregamento da página. |

## Tecnologias e Arquitetura

O desenvolvimento seguiu princípios modernos de engenharia de software para garantir a modularidade e a manutenibilidade do código.

A estrutura do projeto utiliza **Módulos ES6**, permitindo a separação de responsabilidades entre componentes de interface, lógica de API e utilitários de armazenamento. O layout foi construído com **CSS Responsivo**, garantindo uma visualização adequada em dispositivos móveis e desktops.

## Instruções de Execução

Para executar o projeto localmente, siga as etapas descritas abaixo:

1.  **Extração**: Baixe e extraia o conteúdo do arquivo ZIP em um diretório de sua preferência.
2.  **Servidor Local**: Devido ao uso de módulos JavaScript (`type="module"`), a aplicação deve ser servida através de um servidor local para evitar restrições de segurança do navegador (CORS/MIME).
    -   Utilize a extensão **Live Server** no VS Code.
    -   Ou execute o comando `npx serve .` no terminal dentro da pasta do projeto.
3.  **Acesso**: Abra o navegador no endereço fornecido pelo servidor (geralmente `http://localhost:5500` ou similar).

## Estrutura de Arquivos

| Diretório/Arquivo | Função |
| :--- | :--- |
| `index.html` | Ponto de entrada e estrutura base do DOM. |
| `style.css` | Definições de estilo e variáveis de tema. |
| `js/main.js` | Orquestrador principal da lógica da aplicação. |
| `js/api.js` | Módulo responsável pela comunicação com a Fake Store API. |
| `js/components/` | Contém os componentes modulares (Header e ProductCard). |
| `js/utils/` | Funções utilitárias para manipulação do `localStorage`. |
