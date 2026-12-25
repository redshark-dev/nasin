# Chat service

Answers the practice chat with the Gemma 4 E4B on our own server. It needs Node 24 and no packages, stores nothing and logs no messages.

```sh
AI_KEY_FILE=~/.config/ki-api-key node server/main.ts     # 127.0.0.1:4190, or PORT
AI_KEY_FILE=~/.config/ki-api-key node server/measure.ts  # 33 messages, to judge the language
```

`npm run dev` passes `/api/chat` on to it. In front of it, nginx sends `/api/chat` and sets `X-Real-IP`; without that header all people share one limit.

Gemma alone writes poor Toki Pona. It first writes its reply in English, then translates it. `mend` corrects slips that have one correction, `sound` rejects the rest, and the service asks again.

A new language needs a `Partner`, an entry in `main.ts`, and `chat` and the exercise in its course.
