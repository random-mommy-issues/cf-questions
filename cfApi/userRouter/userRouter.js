import express from 'express' ; 
import { createUserController , fetchUserController } from '../userController/userController.js';
const router = express.Router()  ; 

router.get('/userProfile' ,  fetchUserController) ;
router.post('/createUser' ,  createUserController) ; 

export default router ; 