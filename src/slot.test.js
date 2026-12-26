import { afterEach, expect, test, vi } from 'vitest'
import { createApp } from 'vue'
import App from './App.vue'
import { resolveSpin } from './slot'

const cherry = { name: 'cherry', points: 10 }
const lemon = { name: 'lemon', points: 20 }

afterEach(() => vi.restoreAllMocks())

test('una tirada sin premio cuesta 10', () => {
  expect(resolveSpin(100, 10, [cherry, cherry, lemon])).toEqual({ budget: 90, prize: 0, gameOver: false })
})

test('tres iguales pagan sus puntos por 3', () => {
  expect(resolveSpin(100, 10, [lemon, lemon, lemon])).toEqual({ budget: 150, prize: 60, gameOver: false })
})

test('la partida termina cuando no queda para otra tirada', () => {
  expect(resolveSpin(10, 10, [cherry, lemon, cherry]).gameOver).toBe(true)
  expect(resolveSpin(10, 10, [cherry, cherry, cherry]).gameOver).toBe(false)
})

test('abrir y reiniciar la partida no cobra ni da premios', () => {
  // Siempre el mismo símbolo: si contara como tirada, habría premio.
  vi.spyOn(Math, 'random').mockReturnValue(0)
  const app = createApp(App)
  const game = app.mount(document.createElement('div'))

  expect(game.budget).toBe(100)
  expect(game.message).toBe('')
  expect(game.currentReels).toHaveLength(3)

  game.spin()
  expect(game.budget).toBe(120)

  game.restartGame()
  expect(game.budget).toBe(100)
  expect(game.message).toBe('')

  app.unmount()
})
