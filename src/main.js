#!/usr/bin/env node
import { fileURLToPath } from 'url'
import { helloWorld } from './hello-world.js'

export { helloWorld }

export function run() {
  helloWorld()
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  run()
}