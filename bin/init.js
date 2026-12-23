import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import prompts from 'prompts'

const questions = [
  {
    type: 'text',
    name: 'lightroom_ws_url',
    message: 'Lightroom WebSocket URL',
    initial: 'ws://127.0.0.1:7682',
    validate: (input) => (URL.canParse(input) ? true : 'Input must be a valid URL'),
  },
  {
    type: 'text',
    name: 'port',
    message: 'HTTP server port',
    initial: '3000',
    validate: (input) => {
      const port = Number(input)
      return Number.isSafeInteger(port) && port > 0 && port <= 65535
        ? true
        : 'Input must be a valid port number (1-65535)'
    },
  },
]

export const init = async (configPath) => {
  const values = await prompts(questions)

  const env = `
LIGHTROOM_WS_URL=${values.lightroom_ws_url ?? ''}
PORT=${values.port ?? ''}
`.trim()

  if (!configPath) configPath = '.env'
  const filePath = path.resolve(process.cwd(), configPath)

  fs.writeFileSync(filePath, env, { encoding: 'utf8' })
  console.log(`File with environment variables created at '${filePath}'`)
}
