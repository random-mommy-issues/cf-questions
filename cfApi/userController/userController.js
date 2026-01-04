import { createUser  ,fetchUser } from "./createUserController.js";
import { createSubmission  } from "./createSubmissionController.js";

export const createUserController = async (req, res) =>{

    const handle = req.body.handle ; 
    const controller1 = new createUser(handle) ;
    const controller2 = new createSubmission(handle) ; 
    
    const user = await controller1.createNew() ;
    const subs = await controller2.createSub() ; 


    res.json({
        "userData" : user , 
        "submissions" : subs.submissions 
    }) ; 
    
};

export const fetchUserController = async (req , res) =>{
    const handle = req.body.handle ; 
    const controller = new fetchUser(handle) ; 
    const r = await controller.findUser(); 
    res.json(r)  ; 
}


