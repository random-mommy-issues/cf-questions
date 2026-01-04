import express from 'express' ; 
import { createUserController , fetchUserController } from '../userController/userController.js';
const router = express.Router()  ; 

router.get('/userProfile' ,  createUserController) ;
router.post('/createUser' ,  fetchUserController) ; 

export default router ; 