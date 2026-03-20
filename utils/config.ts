import dotenv from 'dotenv';

dotenv.config({quiet:true});

export const config = {
  testUsername: process.env.TEST_USERNAME!,
  testEmail: process.env.TEST_EMAIL!,
  testPass: process.env.TEST_PASS!,
  apiUrl: process.env.API_URL || "https://api.realworld.show/api",
  baseUrl: process.env.BASE_URL || "https://demo.realworld.io",
  userService: process.env.USERS_SERVICE || "/users",
  loginService: process.env.USERS_LOGIN_SERVICE || "/users/login"
};