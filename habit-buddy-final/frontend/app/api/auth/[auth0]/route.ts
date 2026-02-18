// This file automatically handles Login, Logout, and Callback for Auth0
import { handleAuth } from '@auth0/nextjs-auth0';

export const GET = handleAuth();