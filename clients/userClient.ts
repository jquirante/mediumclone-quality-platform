import { APIRequestContext } from '@playwright/test';
import { config } from '../utils/config';

class userClient {

    private request: APIRequestContext;

    constructor(request: APIRequestContext ){
        this.request = request;
    }

    async registerUser(payload:any)  {

        return this.request.post(`${config.apiUrl}${config.userService}`, {data:payload})
    }

    async getCurrentUser() {
        return this.request.get(`${config.apiUrl}${config.userService}`)
    }

    async updateUser(payload:any) {
        return this.request.put(`${config.apiUrl}${config.userService}`, {data:payload})
    }

}

export default userClient;