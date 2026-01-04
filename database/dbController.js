import { MongoClient, ServerApiVersion } from 'mongodb';

class MongoDB {
    constructor(uri) {
        this.client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            }
        });
    }

    async connect() {
        await this.client.connect();
        console.log("Connected to MongoDB");
    }

    async ping() {
        await this.client.db("admin").command({ ping: 1 });
        console.log("Ping successful");
    }

    async close() {
        await this.client.close();
        console.log("MongoDB connection closed");
    }
}

export { MongoDB };
