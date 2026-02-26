import Fastify from 'fastify'
import driversRoutes from './routes/drivers.js'

const fastify = Fastify({
  logger: true
})


fastify.get('/', async () => {
  return { message: '🏎️ F1 Minimal API rodando' }
})


fastify.register(driversRoutes, { prefix: '/drivers' })

const start = async () => {
  try {
    await fastify.listen({ port: 3333 })
    console.log('Servidor rodando em http://localhost:3333')
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
