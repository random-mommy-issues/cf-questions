import {User} from '../userClass.js' ; 
import user from '../userApiClass.js' ; 
import userdb from '../../database/userClass.js' ;
import subdb from  '../../database/submissionClass.js' ;
class createUser { 
    constructor (handle){
        this.handle = handle  ;
    }

    async createNew() {
        const userData = await user.fetchUser(this.handle) ; 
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
        const res = {user , submissions : subs} ; 
        return res ; 
    }

}
export {createUser , fetchUser} ; 