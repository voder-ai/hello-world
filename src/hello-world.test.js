import { describe, it, expect } from 'vitest'
import { helloWorld } from './hello-world.js'

describe('helloWorld()', () => {
  it('prints "Hello, World!" to the console', () => {
    let output = ''
    const originalLog = console.log
    console.log = (msg) => {
      output += msg + '\n'
    }

    try {
      helloWorld()
      expect(output).toBe('Hello, World!\n')
    } finally {
      // Always restore the original console.log even if the test fails
      console.log = originalLog
    }
  })
})
