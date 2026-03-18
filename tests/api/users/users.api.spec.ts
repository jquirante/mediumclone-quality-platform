import { test, expect } from '@playwright/test';
import { config } from '../../../utils/config';
import userClient from '../../../clients/userClient';

test('verify user can be created successfuly', async ({request}) => {

    const client = new userClient(request);
    const currentDate = Date.now();
    const newUsername = `JQTestUser${currentDate}`
    const newEmail = `jqtestuser${currentDate}@gmail.com`

    let payload = {
        "user":{
            "username": newUsername,
            "email": newEmail,
            "password": config.testPass
        }
    };
    
    const response = await client.registerUser(payload);
    const responseBody = await response.json();
    
    expect(response.status()).toBe(201);
    expect(responseBody.user.username).toBe(newUsername);
    expect(responseBody.user.email).toBe(newEmail);
    expect(responseBody.user.token).toBeTruthy();

})

