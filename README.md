# nuxt-test-14-dec

Basit Nuxt test projesi. Arayüz, Nuxt backend'deki `/api/ping` endpoint'ine dakikada 1 istek atar ve gelen cevabı ("Geldi") tarihle birlikte listeler.

## Geliştirme

```bash
pnpm install
pnpm dev
```

## Docker

```bash
docker build -t nuxt-test .
docker run -p 3000:3000 nuxt-test
```

http://localhost:3000
