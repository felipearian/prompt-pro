# prompt-pro

Mod do Claude Code que reescreve cada prompt que você manda no formato curto e verificável que o poteto (Lauren Tan, autor do pstack) ou o Matt Pocock usariam: o objetivo, um "pronto quando...", a prova que você quer ver, os fatos que você deu e as suas restrições reais. Ele deixa de fora o "como fazer" e nunca acrescenta fatos que você não escreveu.

![prompt-pro: o que você digita e o que a sessão recebe](docs/images/hero.png)

![Claude Code](https://img.shields.io/badge/Claude%20Code-mod-D97757)
![TypeScript](https://img.shields.io/badge/TypeScript-hooks-3178C6?logo=typescript&logoColor=white)
![Modelo](https://img.shields.io/badge/reescrita-Sonnet-555)
![Versão](https://img.shields.io/badge/vers%C3%A3o-0.1.0-blue)

## O que faz

- O transcript mostra o prompt reescrito. O Claude também recebe as suas palavras originais como contexto oculto, e elas valem mais se as duas versões discordarem.
- Respostas curtas (menos de 6 palavras, como "ok" ou "sim, pode fazer") e comandos de barra passam como você digitou.
- Comece o prompt com `!` para mandar exatamente como digitou.
- Se a reescrita falhar ou passar de 25 segundos, o prompt vai como digitado e um aviso aparece na tela.
- Mantém o seu idioma: português continua português.
- Só mexe no que uma pessoa digitou (composer, bridge ou SDK). Mensagens internas da sessão passam direto.

Cada reescrita é uma chamada curta ao Sonnet, com esforço baixo, cobrada na conta da própria sessão.

![Regras de passagem de cada prompt](docs/images/regras.png)

> O exemplo da imagem do topo mostra o formato que as regras pedem. Não é uma saída gravada do mod.

## Como funciona

```mermaid
sequenceDiagram
  participant Você
  participant Hook as prompt-pro (prompt.submit)
  participant Sonnet
  participant Sessão as Sessão do Claude Code
  Você->>Hook: prompt digitado
  alt comando, menos de 6 palavras ou não veio de uma pessoa
    Hook->>Sessão: texto como digitado
  else começa com "!"
    Hook->>Sessão: texto sem o "!"
  else
    Hook->>Sonnet: regras + prompt (até 25 s)
    Sonnet-->>Hook: prompt reescrito
    Hook->>Sessão: reescrito + original como contexto oculto
  end
```

As regras da reescrita estão em [`hooks/rules.ts`](hooks/rules.ts). Elas vêm do guia do pstack (poteto-mode, prompting, unslop) e das skills do Matt Pocock (triage, to-spec, to-tickets, diagnosing-bugs, writing-for-agents). Resumo:

- **O que entra:** objetivo, "pronto quando..." com algo que passa ou falha, a prova pedida, os fatos que você deu (ids, links, erros, nomes de arquivo copiados como estão) e as restrições que você escreveu.
- **Formato por tipo:** bug vira "sintoma, reproduza primeiro, depois corrija"; funcionalidade com várias partes vira uma frase de objetivo e critérios `- [ ]`; pedido vago vira "reescreva o problema com suas palavras e não mexa no código ainda".
- **O que sai:** passos de implementação, palpites sobre a causa, frases de enchimento e qualquer coisa que não estava no original.

## Instalar

No prompt de uma sessão do Claude Code:

```
/plugin install prompt-pro --marketplace felipenunes07/prompt-pro
```

Responda `y` para adicionar o marketplace e escolha o escopo.

Pelo terminal:

```
claude plugin install prompt-pro --marketplace felipenunes07/prompt-pro
```

## Estrutura

```
.claude-plugin/
  plugin.json        nome, versão e descrição do mod
  marketplace.json   marketplace com este único mod
hooks/
  hooks.json         aponta para register.ts
  register.ts        o hook prompt.submit: decide se reescreve e chama o Sonnet
  rules.ts           o prompt de sistema com as regras da reescrita
```

Para mudar o comportamento, edite as constantes no topo de `hooks/register.ts` (`RAW_PREFIX`, `MIN_WORDS`) ou as regras em `hooks/rules.ts`.

## In English

A Claude Code mod that rewrites each prompt you send into the short, checkable prompt poteto or Matt Pocock would type: the goal, a "done means ..." check, the proof wanted, the facts you gave and your real constraints. Your original words still reach Claude as hidden context and win if the two disagree. Short replies and slash commands pass as typed; start a prompt with `!` to skip the rewrite.
