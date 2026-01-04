import { Submission } from "../submissionClass.js";
import submission from  "../submissionApiClass.js";
import subDB from '../../database/submissionClass.js' ; 

class createSubmission{

    constructor(handle){
        this.handle = handle ; 
    }
    
    async createSub(){
        const subs = await submission.fetchUserSubmissions(this.handle) ;
        const s = new Submission (this.handle , subs) ; 
        await subDB.insert(s) ;
        return s ; 

    }

}

export {createSubmission} ; 