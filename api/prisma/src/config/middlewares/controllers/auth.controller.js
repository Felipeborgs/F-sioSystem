const prisma = require('../config/prisma')

const bcrypt = require('bcryptjs')

const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {

  const { nome, email, senha } = req.body

  const hash = await bcrypt.hash(senha, 10)

  const usuario = await prisma.usuario.create({
    data: {
      nome,
      email,
      senha: hash
    }
  })

  res.json(usuario)
}

exports.login = async (req, res) => {

  const { email, senha } = req.body

  const usuario = await prisma.usuario.findUnique({
    where: { email }
  })

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuário não encontrado'
    })
  }

  const senhaValida = await bcrypt.compare(
    senha,
    usuario.senha
  )

  if (!senhaValida) {
    return res.status(401).json({
      error: 'Senha inválida'
    })
  }

  const token = jwt.sign(
    {
      id: usuario.id
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '7d'
    }
  )

  res.json({ token })
}