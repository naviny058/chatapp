const { Router } = require('express')
const { getUserForSidebar,
  getMessages,
  sendMessage } = require('../controllers/message.controller');
const { protectRoute } = require('../middleware/auth.middleware');
const router = Router();
const multer = require('multer')

const upload = multer({ storage: multer.memoryStorage() })

router.get('/users', protectRoute, getUserForSidebar);
router.get('/:id', protectRoute, getMessages);
router.post('/send/:id', protectRoute, upload.single('image'), sendMessage);

module.exports = router;