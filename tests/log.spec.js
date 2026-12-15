const log = require('../lib/log')
const stripAnsi = require('strip-ansi');

const org = 'foojs'
const issue = {
    title: 'Add BAZ support',
    pr: 123,
    labels: [[Object], [Object], [Object]],
    state: 'open',
    repo: 'https://api.github.com/foojs/barjs',
    url: 'https://github.com/foojs/barjs/issues/123',
    assignee: null,
    assignees: [],
    locked: false
}

describe('log', () => {
    test('etapa 1: devuelve una salida asincrona', async () => {
        const actualOutput = await log(issue, org)

        expect(typeof actualOutput).toBe('string')
    })

    test('etapa 2: incluye el proyecto en la cabecera', async () => {
        const actualOutput = stripAnsi(await log(issue, org))

        expect(actualOutput).toContain('Good First Issue in foojs:')
    })

    test('etapa 3: incluye el titulo, repositorio, numero y estado', async () => {
        const actualOutput = stripAnsi(await log(issue, org))

        expect(actualOutput).toContain('- Title: Add BAZ support')
        expect(actualOutput).toContain('- Repository: foojs/barjs')
        expect(actualOutput).toContain('- Issue: #123')
        expect(actualOutput).toContain('- Status: open')
    })

    test('etapa 4: muestra el estado de asignacion y el enlace', async () => {
        const actualOutput = stripAnsi(await log(issue, org))

        expect(actualOutput).toContain('- Assigned to: unassigned!')
        expect(actualOutput).toContain('Start now: https://github.com/foojs/barjs/issues/123')
    })

    test('etapa 5: devuelve el formato final completo', async () => {
        const expectedOutput = `
╭──────────────────────────────────────────────────────────╮
│                                                          │
│   Good First Issue in foojs:                             │
│                                                          │
│     - Title: Add BAZ support                             │
│     - Repository: foojs/barjs                            │
│     - Issue: #123                                        │
│     - Status: open                                       │
│     - Assigned to: unassigned!                           │
│                                                          │
│   Start now: https://github.com/foojs/barjs/issues/123   │
│                                                          │
╰──────────────────────────────────────────────────────────╯
`

        const actualOutput = await log(issue, org)

        expect(expectedOutput).toBe(stripAnsi(actualOutput))
    })
})
