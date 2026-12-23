import path from 'node:path'

const DEFAULT_ENV_PATH = path.resolve(process.cwd(), '.env')

export const loadEnv = (configPath) => {
  if (!configPath) configPath = DEFAULT_ENV_PATH

  try {
    process.loadEnvFile(configPath)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}
