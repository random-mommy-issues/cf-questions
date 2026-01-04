import db from "./dbClass.js";



class userClass {
    constructor(db ) {
        this.db = db;
        this.collection = this.db.client
            .db("cf")
            .collection("users");
    }

    async insert(user) {
        return await this.collection.insertOne(user);
    }

    async findUser(handle) {
        const ans =  await this.collection.findOne({ handle });
        //console.log(ans) ; 
        return ans ;
    }

    async upsert(user) {
        return await this.collection.updateOne(
            { handle: user.handle },
            { $set: user },
            { upsert: true }
        );
    }
}
export default new userClass(db) ; 