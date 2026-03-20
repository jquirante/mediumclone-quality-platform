import { APIRequestContext } from '@playwright/test'
import {config} from '../utils/config'

class authClient {
    
    private request: APIRequestContext;

    constructor(request: APIRequestContext){
       this.request = request;
    }

    async login(user: any, pass: any) {
        const loginUrl = `${config.apiUrl}${config.loginService}`;
        
        return this.request.post(loginUrl, {
            data:{
                "user":{
                    "email": user,
                    "password": pass
                }
            }
        });
    }
  
}

export default authClient;