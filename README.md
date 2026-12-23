# Plugins da Gennesi

Use a [Gennesi](https://gennesi.com.br) de dentro do seu aplicativo de IA. Com o plugin instalado, você pede em português e o aplicativo trabalha nos cursos e nas matrículas da sua organização.

| Exemplo de pedido | O que acontece |
|---|---|
| "Crie um curso a partir deste documento" | O aplicativo propõe os módulos e as aulas. Depois do seu OK, grava tudo como rascunho. |
| "Revise as aulas do curso de Excel" | Você recebe uma lista de problemas com a correção sugerida e escolhe o que mudar. |
| "Publique o curso de Excel" | Mostra o que vai ao ar, o que impede a publicação e onde o curso é usado. Só publica depois da sua confirmação. |
| "Matricule estas pessoas no curso de Excel" | Quem já é membro ganha acesso até a data que você definir. Os outros recebem um convite por e-mail e só podem ser matriculados depois de aceitar. |
| "Quem está sem acessar há 30 dias?" | Mostra as pessoas sem atividade e o desempenho de cada curso. |

Curso novo fica em rascunho até alguém publicar. Você pode publicar no Painel ou pedir ao aplicativo, que também tira cursos do ar. Para isso, ele precisa da permissão "Publicar e despublicar", que vem desmarcada. As correções em aulas publicadas não passam por essa etapa: os alunos veem o texto novo assim que ele é gravado.

## Antes de instalar

Só administradores da organização conseguem conectar um aplicativo. Se você não é um, peça a quem administra.

## Instalar

### Claude Code

Dentro do Claude Code, digite:

```
/plugin marketplace add gennesi/plugins
/plugin install gennesi@gennesi
```

Para entrar na sua conta, digite `/mcp`, escolha o servidor da Gennesi e autentique.

### Codex

No terminal:

```
codex plugin marketplace add gennesi/plugins
codex plugin add gennesi@gennesi
codex mcp login gennesi
```

O último comando abre o navegador para você entrar.

### Gemini CLI

No terminal:

```
gemini extensions install https://github.com/gennesi/plugins
```

Abra o Gemini CLI e digite `/mcp auth gennesi` para entrar na sua conta.

### Antigravity

No terminal:

```
agy plugin install https://github.com/gennesi/plugins
```

No Antigravity, abra a lista de servidores MCP e clique em Authenticate ao lado de gennesi.

### Claude (site ou aplicativo) e OpenCode

Esses dois se conectam sem o plugin. O passo a passo está no Painel, em Configurações, Integrações, Servidor MCP.

## O que o aplicativo pode acessar

Ao entrar, o navegador mostra qual aplicativo está pedindo acesso e a qual organização. Confira as permissões antes de confirmar.

- **Já vem marcado:** ver cursos e aulas, a biblioteca de mídia e os webhooks, sem dados de pessoas.
- **Vem desmarcado:** ver dados de pessoas, fazer alterações e publicar. Se você liberar os dados de pessoas, nomes, e-mails e progresso passam a ser enviados ao aplicativo de IA.

O acesso continua enquanto o aplicativo for usado e expira depois de 30 dias parado. Também termina se você deixar de ser administrador.

## Desconectar

No Painel, abra Configurações, Integrações, Servidor MCP. Em "Aplicativos conectados", clique em Desconectar. Remover o plugin do computador não desfaz a conexão.

## Para quem desenvolve

O pacote fica na raiz do repositório porque o Gemini CLI e o Antigravity instalam direto da URL. Os aplicativos compartilham a pasta `skills/`, e cada um lê o próprio manifesto:

| Arquivo | Quem lê |
|---|---|
| `plugin.json` e `mcp.json` | Codex e outros aplicativos que seguem o padrão [Agent Plugins](https://agent-plugins.org) |
| `plugin.json` e `mcp_config.json` | Antigravity |
| `.claude-plugin/` e `.mcp.json` | Claude Code |
| `.agents/plugins/marketplace.json` | Catálogo do Codex |
| `gemini-extension.json` | Gemini CLI |

A cada mudança, aumente a versão em `plugin.json`, `.claude-plugin/plugin.json` e `gemini-extension.json`. É por ela que os aplicativos percebem a atualização.

Antes de publicar, rode:

```
node scripts/conferir.mjs
```

O script compara a versão e o endereço entre os manifestos, confere se as ferramentas citadas nas skills existem e procura segredos nos arquivos.

## Licença

[MIT](LICENSE)
