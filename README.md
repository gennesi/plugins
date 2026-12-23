# Plugins da Gennesi

Conecta aplicativos de IA à sua organização na [Gennesi](https://gennesi.com.br). O plugin traz o endereço do servidor MCP e quatro skills:

| Skill | O que faz |
|---|---|
| `criar-curso` | Monta um curso em rascunho a partir de um documento ou tema |
| `revisar-conteudo` | Revisa aulas e corrige o que você aprovar |
| `matricular-alunos` | Convida pessoas e dá acesso a cursos |
| `acompanhar-alunos` | Resume o andamento e quem está sem atividade |

Você entra pelo navegador, escolhe a organização e marca as permissões. Só administradores podem conectar. Não há chave nem senha neste repositório.

## Instalar

**Claude Code**

```
/plugin marketplace add gennesi/plugins
/plugin install gennesi@gennesi
```

Depois, digite `/mcp`, escolha o servidor da Gennesi e autentique.

**Codex**

```
codex plugin marketplace add gennesi/plugins
codex plugin add gennesi@gennesi
codex mcp login gennesi
```

**Gemini CLI**

```
gemini extensions install https://github.com/gennesi/plugins
```

Depois, abra o Gemini CLI e digite `/mcp auth gennesi`.

**Antigravity**

```
agy plugin install https://github.com/gennesi/plugins
```

**OpenCode e Claude na web** não precisam de plugin. Siga as instruções do painel da Gennesi em Configurações, Integrações, Servidor MCP.

## Desconectar

No painel da Gennesi, em Configurações, Integrações, Servidor MCP. O aplicativo perde o acesso na hora.

## Desenvolvimento

O pacote fica na raiz porque o Gemini CLI e o Antigravity instalam a partir da URL do repositório. Todos usam a mesma pasta `skills/`.

| Arquivo | Quem lê |
|---|---|
| `plugin.json` e `mcp.json` | Codex e outros que seguem o [Agent Plugins](https://agent-plugins.org) |
| `plugin.json` e `mcp_config.json` | Antigravity |
| `.claude-plugin/` e `.mcp.json` | Claude Code |
| `.agents/plugins/marketplace.json` | Catálogo do Codex |
| `gemini-extension.json` | Gemini CLI |

Antes de publicar, rode `node scripts/conferir.mjs`. Ele confere se a versão e o endereço são iguais em todos os manifestos, se as ferramentas citadas nas skills existem e se não há segredo. Suba a versão nos três manifestos a cada mudança: é por ela que os aplicativos percebem a atualização.

## Licença

[MIT](LICENSE).
