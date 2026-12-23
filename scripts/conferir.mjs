// Confere o que os validadores de cada aplicativo não enxergam: os manifestos combinam entre si,
// as skills só citam ferramentas que existem e nada parece um segredo.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const MCP_URL = 'https://api.gennesi.com.br/mcp'
// Copiada de `src/modules/mcp-contracts/v1.ts` da API em 23/12/2026.
const TOOLS = new Set(`
get_capabilities get_organization_context search
course_archive course_create_draft course_get course_list course_update_draft course_upsert_outline
course_publish course_publish_check course_unpublish
module_create module_list module_reorder module_update
lesson_create lesson_get_batch lesson_list lesson_reorder lesson_update
media_abort_upload media_complete_upload media_get media_get_processing_status media_list media_prepare_upload media_publish_image
member_create_or_invite member_get member_list member_update
enrollment_grant enrollment_list enrollment_revoke enrollment_update
report_course_performance report_inactive_members report_overview
webhook_delivery_list webhook_delivery_retry webhook_endpoint_list webhook_event_types
`.trim().split(/\s+/).map((name) => `gennesi_${name}`))

const errors = []
const check = (ok, message) => { if (!ok) errors.push(message) }
const json = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'))

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === '.git' || name === 'node_modules') return []
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : [path]
  })
}

const manifests = ['plugin.json', '.claude-plugin/plugin.json', 'gemini-extension.json']
const [first] = manifests.map(json)
for (const path of manifests) {
  const manifest = json(path)
  check(manifest.name === 'gennesi', `${path}: nome diferente de "gennesi"`)
  check(manifest.version === first.version, `${path}: versão ${manifest.version}, esperado ${first.version}`)
}
for (const path of ['mcp.json', '.mcp.json', 'mcp_config.json', 'gemini-extension.json']) {
  const server = json(path).mcpServers.gennesi
  check((server.url ?? server.serverUrl) === MCP_URL, `${path}: endereço do MCP diferente de ${MCP_URL}`)
  check(!server.headers, `${path}: não use cabeçalho fixo, o login é pelo navegador`)
}
for (const path of ['.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json']) {
  check(json(path).plugins.some((plugin) => plugin.name === 'gennesi'), `${path}: plugin "gennesi" ausente`)
}

for (const name of readdirSync(join(root, 'skills'))) {
  const text = readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8')
  const head = text.match(/^---\nname: (.+)\ndescription: (.+)\n---\n/)
  check(head?.[1] === name, `skills/${name}: "name" precisa ser igual à pasta`)
  check(head && head[2].length <= 1024, `skills/${name}: descrição ausente ou com mais de 1024 caracteres`)
  for (const [tool] of text.matchAll(/gennesi_[a-z_]+/g)) check(TOOLS.has(tool), `skills/${name}: ferramenta desconhecida ${tool}`)
}

const SECRET = /gns_(?:live|oat|ort)_[A-Za-z0-9]|Bearer\s+[A-Za-z0-9._-]{16}|-----BEGIN|(?:ghp|github_pat|sk)[_-][A-Za-z0-9]{16}/
for (const path of files(root).filter((path) => path !== fileURLToPath(import.meta.url))) check(!SECRET.test(readFileSync(path, 'utf8')), `${relative(root, path)}: parece conter um segredo`)

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`Tudo certo: versão ${first.version}, ${readdirSync(join(root, 'skills')).length} skills.`)
