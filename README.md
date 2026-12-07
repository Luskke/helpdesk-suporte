# Helpdesk — Chamados de Suporte Técnico

Sistema simples de abertura e acompanhamento de chamados de suporte técnico, com os dados salvos no navegador.

## O que faz

- **Abrir chamado:** título, solicitante, categoria (Hardware, Software, Rede e internet, Impressora, E-mail e contas, Outro), prioridade (Baixa, Média, Alta, Urgente) e descrição.
- **Listar chamados** ordenados por prioridade, com os resolvidos por último.
- **Filtrar** por status, categoria e busca por título ou solicitante.
- **Fluxo de atendimento:** Aberto → Em atendimento → Resolvido (com opção de reabrir).
- **Excluir** chamados.
- **Estatísticas:** total, abertos, em atendimento, resolvidos e urgentes ainda abertos.
- **Persistência:** tudo é salvo em `localStorage`, então os dados continuam lá ao recarregar a página.

## Tecnologias

- HTML5, CSS3 e JavaScript puro (sem frameworks nem dependências externas).

## Como rodar

1. Abra o arquivo `index.html` em qualquer navegador moderno (duplo clique ou arraste para o navegador).
2. Não precisa de servidor nem de instalação.

Na primeira abertura o sistema já vem com chamados de exemplo para demonstração.
