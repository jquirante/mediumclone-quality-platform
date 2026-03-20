import { test,expect } from '@playwright/test';
import { config } from '../../../utils/config';
import authClient from '../../../clients/authClient';

test('verify user can login successfully', async ({ request })=> {

    let authSession = new authClient(request);

    let payload = {
            "user":{
                "email": config.testEmail,
                "password": config.testPass
            }
        }

    const response = await authSession.login(config.testEmail, config.testPass);
    const responseBody = await response.json();
    
    expect(response.status()).toBe(200);
    expect(responseBody.user.email).toBe(config.testEmail);
    expect(responseBody.user.token).toBeTruthy();

})