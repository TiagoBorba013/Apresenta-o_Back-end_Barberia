const express = require('express');
const controller = require('../controllers/barbeiroController');
const router = express.Router();

router.get('/', controller.listar);
router.post('/', controller.criar);
router.delete('/:id', controller.excluir);

module.exports = router;
