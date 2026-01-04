import axios from 'axios' ; 

const BASE_URL = "https://codeforces.com/api";

class submissionsApi{
    constructor(uri = BASE_URL){
        this.uri = uri ; 

    }
    async  fetchUserSubmissions(handle, limit = 2000) {
        const res = await axios.get(`${this.uri}/user.status`, {
            params: { handle }
        });

        return res.data.result.slice(0, limit);
    }
}

export default new submissionsApi() ; 