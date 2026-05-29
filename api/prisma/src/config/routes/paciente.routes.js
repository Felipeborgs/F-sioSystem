const express = require('express')

const router = express.Router()

const autenticar = require('../middlewares/autenticar')

const controller = require('../controllers/paciente.controller')

router.use(autenticar)

router.get('/', controller.listar)

router.post('/', controller.criar)

router.put('/:id', controller.atualizar)

router.delete('/:id', controller.remover)

module.exports = router