import { createHandler } from '../server/contact.js';
import { send } from '../server/mail.js';

export const POST = createHandler({ send, contact: process.env.CONTACT_TO });
