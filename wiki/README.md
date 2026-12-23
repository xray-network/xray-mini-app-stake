# Stake documentation

Public URL: https://wiki.xraynetwork.io/mini-apps/xray-stake/

This independent Rspress site serves the project documentation from `src/pages/`.

Run commands from this directory, independently of the product workspace:

```sh
npm install --workspaces=false
npm run dev --workspaces=false
npm run typecheck --workspaces=false
npm run build --workspaces=false
npm run deploy --workspaces=false
```

Development and preview use port 10016. The `wiki-xray-mini-app-stake-docs` Worker serves `build/mini-apps/xray-stake`
through its exact path and wildcard route. Rspress builds with base `/mini-apps/xray-stake/`; Wrangler uploads
`build/` so requests keep that prefix. The build does not deploy.
