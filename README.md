# prompt-pro

A Claude Code mod that rewrites each prompt you send into the short, checkable prompt poteto (Lauren Tan, pstack) or Matt Pocock would type: the goal, a "done means ..." check, the proof wanted, the facts you gave and your real constraints. It leaves out the how and never adds facts you did not write.

- The transcript shows the rewritten prompt. Claude also gets your original words as hidden context, and they win if the two disagree.
- Short replies (under 6 words, like "ok" or "yes, do it") and slash commands pass as typed.
- Start a prompt with `!` to send it exactly as typed.
- If the rewrite fails or takes over 25 seconds, the prompt goes as typed and a toast says so.
- It keeps your language: Portuguese stays Portuguese.

Each rewrite is one short Sonnet call, billed to the session's own account.

## Install

At the prompt of a Claude Code session:

```
/plugin install prompt-pro --marketplace felipenunes07/prompt-pro
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```
claude plugin install prompt-pro --marketplace felipenunes07/prompt-pro
```

## Como funciona (pt-BR)

Antes de cada prompt entrar na sessão, o mod reescreve no estilo do poteto e do Matt Pocock: objetivo, "pronto quando...", a prova que você quer ver, os fatos que você deu e as restrições reais. Comece com `!` para mandar sem reescrever.
