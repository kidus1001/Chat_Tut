// stream-chat.d.ts
import 'stream-chat';

declare module 'stream-chat' {
  interface User {
    firstName?: string;
    lastName?: string;
    hashedPassword?: string;
  }
}