const { Router } = require('express')
const { register, login,
  logout,
  updateProfile,
} = require('../controllers/auth.controller')
const { validateRegisterRequest } = require('../middleware/auth.middleware')

const router = Router();

router.post('/register', validateRegisterRequest, register);
router.post('/login', login);
router.post('/logout', logout);
router.post('/update-profile', updateProfile);
module.exports = router;