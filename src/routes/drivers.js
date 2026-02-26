import { drivers, getNextId } from '../data/drivers.js'

export default async function driversRoutes(fastify, options) {

  // GET - listar todos
  fastify.get('/', async (request, reply) => {
    return drivers
  })

  // GET - buscar por ID
  fastify.get('/:id', async (request, reply) => {
    const id = Number(request.params.id)
    const driver = drivers.find(d => d.id === id)

    if (!driver) {
      return reply.status(404).send({ message: 'Driver not found' })
    }

    return driver
  })

  // POST - criar piloto
  fastify.post('/', async (request, reply) => {
    const { name, nationality, team, championships } = request.body

    const newDriver = {
      id: getNextId(),
      name,
      nationality,
      team,
      championships
    }

    drivers.push(newDriver)

    return reply.status(201).send(newDriver)
  })

  // PUT - atualizar piloto
  fastify.put('/:id', async (request, reply) => {
    const id = Number(request.params.id)
    const index = drivers.findIndex(d => d.id === id)

    if (index === -1) {
      return reply.status(404).send({ message: 'Driver not found' })
    }

    const { name, nationality, team, championships } = request.body

    drivers[index] = {
      ...drivers[index],
      name,
      nationality,
      team,
      championships
    }

    return drivers[index]
  })

  // DELETE - remover piloto
  fastify.delete('/:id', async (request, reply) => {
    const id = Number(request.params.id)
    const index = drivers.findIndex(d => d.id === id)

    if (index === -1) {
      return reply.status(404).send({ message: 'Driver not found' })
    }

    const removed = drivers.splice(index, 1)

    return removed[0]
  })
}
