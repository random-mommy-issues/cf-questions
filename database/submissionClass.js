
import db from "./dbClass.js";

class submissionClass {
    constructor(dbInstance) {
        this.db = dbInstance;
        this.collection = this.db.client
            .db("cf")
            .collection("submissions");
    }

    async insert(submission) {
        return await this.collection.insertOne(submission);
    }

    async insertMany(submissions) {
        if (!submissions.length) return;
        return await this.collection.insertMany(submissions, { ordered: false });
    }

    async findBySubmissionId(submissionId) {
        return await this.collection.findOne({ submissionId });
    }

    async findByHandle(handle) {
        const ans =  await this.collection.find({ handle }).toArray();
        const res = ans[0].submissions; 
        //console.log(ans[0].submissions) ; 
        return res ;
    }

    async upsert(submission) {
        return await this.collection.updateOne(
            { submissionId: submission.submissionId },
            { $set: submission },
            { upsert: true }
        );
    }

    // Get solved problems of a user
    async getSolvedProblems(handle) {
        return await this.collection.distinct("problemId", {
            handle,
            verdict: "OK"
        });
    }
}

export default new submissionClass(db);
