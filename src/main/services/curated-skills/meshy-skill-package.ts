import type { CuratedSkillPackage } from './ego-browser-skill-package'

const MESHY_SKILL_VERSION = '1.0.0'

const MESHY_SKILL_DESCRIPTION =
  'Use the connected Meshy MCP server to generate 3D models from text or images, texture existing models, track asynchronous tasks, and download model files.'

const MESHY_MANIFEST = {
  id: 'meshy-mcp',
  name: 'meshy-mcp',
  version: MESHY_SKILL_VERSION,
  description: MESHY_SKILL_DESCRIPTION,
  entry: 'SKILL.md',
  triggers: {
    commands: ['/meshy-mcp', '/meshy'],
    promptPatterns: ['meshy'],
    fileTypes: []
  },
  allowedTools: [],
  assets: ['references/workflows.md'],
  priority: 0
}

const MESHY_SKILL_MD = `---
name: meshy-mcp
description: "${MESHY_SKILL_DESCRIPTION}"
metadata:
  author: kun
  version: "${MESHY_SKILL_VERSION}"
---

# Meshy MCP (Kun Companion Skill)

Use the live tool schemas on the connected \`meshy\` MCP server (\`https://mcp.meshy.ai/mcp\`). If the tools are missing or unauthorized, ask the user to add **Meshy** from Kun Plugins → MCP → Kun picks and click **Sign in** under Installed to authorize in their browser. No API key is needed for this connector.

- **Check limits first:** Use \`get_balance\` to check credits and remaining downloads without spending credits, and \`get_account\` if plan capabilities matter. Only submit the paid operations the user requested. Do not retry with a new request ID after a timeout; reuse the original ID if the tool accepts it.
- **Choose the right tool:** Use text-to-3D for prompts, image-to-3D for one picture, and multi-image-to-3D for two to four views of the same object. Prefer \`latest\` for geometry where the live schema accepts it; use the tool's supported default otherwise. Do not use deprecated or retired geometry models. Texture model options are separate; do not assume they support \`latest\`.
- **Track asynchronous work:** For submit-only requests, return the task ID. For end-to-end requests, use \`get_task\` with its supported wait option rather than polling in a tight loop. Stop on failure and report it. If still running at the end of the wait budget, return the task ID and last known status so the user can resume without starting over.
- **Deliver only requested outputs:** For local uploads, texturing model choices, or downloading the result, load [the workflow reference](references/workflows.md) with \`load_skill_asset\`.

Official documentation: https://docs.meshy.ai/api/remote-mcp
`

const MESHY_WORKFLOWS_MD = `# Meshy Workflows

## Generation and texturing

- For multiple reference images, use views of the same object with the front image first. Use the formats and inputs accepted by the connected tool.
- When preview and refine are exposed as separate tools, wait for the preview task to succeed before submitting a requested refine. Use the finished task ID to retexture an existing model instead of regenerating its geometry.
- Do not pass \`meshy-7\` as the geometry model for text-to-3D preview or one-call, image-to-3D, or multi-image-to-3D. It retires for geometry on December 31, 2026, but remains supported for textures in refine and retexture where the live tool schema accepts it. See [Model deprecations](https://docs.meshy.ai/api/deprecations).

## Local inputs and outputs

- The hosted server cannot read local paths. For local inputs, use \`create_upload\` if available, upload the file using the returned URL and required headers, then send the resulting reference to the requested generation tool. Do not forward Meshy credentials to the upload host.
- Request the required output format only when the user wants a download. Save files from the temporary URL if the environment supports local writes; verify the saved file and report its path. Otherwise return the link and note that it expires. Do not promise downloads that the account plan does not allow.
`

export const MESHY_CURATED_SKILL_PACKAGE: CuratedSkillPackage = {
  id: 'meshy-mcp',
  version: MESHY_SKILL_VERSION,
  manifestContent: `${JSON.stringify(MESHY_MANIFEST, null, 2)}\n`,
  entryContent: MESHY_SKILL_MD,
  files: [{ relativePath: 'references/workflows.md', content: MESHY_WORKFLOWS_MD }]
}
