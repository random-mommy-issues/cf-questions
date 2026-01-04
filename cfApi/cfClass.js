import axios from 'axios' ; 

const BASE_URL = "https://codeforces.com/api";

class userApi{
    constructor( uri = BASE_URL ){
        this.uri = uri ; 
    }

    async fetchUser( handle) { 
        const res = await axios.get(`${this.uri}/user.info`, {
        params: { handles: handle }
    });
    const u  =res.data.result[0] ; 
    return {
        handle: u.handle,
        rating: u.rating ?? 0,
        maxRating: u.maxRating ?? 0,
        rank: u.rank ?? "unrated"
    };

    }
}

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

export { submissionsApi , userApi} ; 