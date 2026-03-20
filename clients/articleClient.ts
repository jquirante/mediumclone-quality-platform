import { APIRequestContext } from "@playwright/test";
import { config } from '../utils/config';

class articleClient {

    private request: APIRequestContext;
    private token;
    
    constructor(request:APIRequestContext, token: any){
        this.request = request;
        this.token = token;
    }

    async createArticle(payload:any){
        const articleUrl = `${config.apiUrl}/articles`;
        // console.log("ARTICLE URL: ", articleUrl);
        return this.request.post(articleUrl,{
            headers: {
                Authorization: `Token ${this.token}`
            },
            data: payload})
    }
}

export default articleClient;