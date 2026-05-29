const prisma = require('../config/prisma')

exports.listar = async (req, res) => {

  const pacientes = await prisma.paciente.findMany()

  res.json(pacientes)
}

exports.criar = async (req, res) => {

  const paciente = await prisma.paciente.create({
    data: req.body
  })

  res.json(paciente)
}

exports.atualizar = async (req, res) => {

  const { id } = req.params

  const paciente = await prisma.paciente.update({
    where: {
      id: Number(id)
    },
    data: req.body
  })

  res.json(paciente)
}

exports.remover = async (req, res) => {

  const { id } = req.params

  await prisma.paciente.delete({
    where: {
      id: Number(id)
    }
  })

  res.json({
    message: 'Paciente removido'
  })
}