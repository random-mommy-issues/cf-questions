import {User} from '../userClass.js' ; 
import user from '../userApiClass.js' ; 
import userdb from '../../database/userClass.js' ;
import subdb from  '../../database/submissionClass.js' ;
class createUser { 
    constructor (handle){
        this.handle = handle  ;
    }

    async createNew() {
        const userData = await user.fetchUser(handle) ; 
        const u = new User (userData) ;
        await userdb.insert(u) ; 
        return u ; 

    }

}
class fetchUser{
    constructor(handle) {this.handle = handle ; }
    async findUser(){
        const user = await userdb.findUser(this.handle) ; 
        const subs  = await subdb.findByHandle(this.handle) ; 
        return {user , subs} ; 
    }

}
export {createUser , fetchUser} ; 