import { test,expect } from '@playwright/test';
import { config } from '../../../utils/config';
import articleClient from '../../../clients/articleClient';
import authClient from '../../../clients/authClient';


test('verify user receives 401 when attempting to create an article with invalid token', async ({request})=>{

    const articleSession = new articleClient(request, 'invalidtoken');

    let payload = {
        "article": {
            "title": "How to train your dragon",
            "description": "Ever wonder how?",
            "body": "You have to believe",
            "tagList": ["reactjs", "angularjs", "dragons"]
        }
    };

   const response = await articleSession.createArticle(payload);

   expect(response.status()).toBe(401);

})

test('verify user can create article successfully', async ({request})=>{

    const authSession = new authClient(request);
    const authTokenResponse = await authSession.login(config.testEmail, config.testPass);
    const authTokenBody = await authTokenResponse.json();
    const articleSession = new articleClient(request, authTokenBody.user.token);

    let payload = {
        "article": {
            "title": "How to train your dragon",
            "description": "Ever wonder how?",
            "body": "You have to believe",
            "tagList": ["reactjs", "angularjs", "dragons"]
        }
    };

   const response = await articleSession.createArticle(payload);
   const articleResponseBody = await response.json();

   expect(response.status()).toBe(201);
   expect(articleResponseBody.article.title).toBe("How to train your dragon");
   expect(articleResponseBody.article.description).toBe("Ever wonder how?");
   expect(articleResponseBody.article.body).toBe("You have to believe");
   expect(articleResponseBody.article.tagList).toEqual(expect.arrayContaining(["reactjs", "angularjs", "dragons"]));
   expect(articleResponseBody.article.author.username).toBe(config.testUsername);

})