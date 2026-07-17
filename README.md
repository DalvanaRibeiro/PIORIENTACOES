# Orientações PI 1 e PI 2 — React

Projeto React simples, sem Firebase, sem login e sem banco de dados.

## Como rodar

1. Extraia o ZIP.
2. Abra o PowerShell na pasta do projeto.
3. Execute:

```powershell
npm install
npm run dev
```

Abra o endereço exibido, normalmente `http://localhost:5173`.

## Caso apareça erro de registry/proxy

Execute antes do `npm install`:

```powershell
npm config set registry https://registry.npmjs.org/
npm config delete proxy
npm config delete https-proxy
```

Depois apague instalações incompletas:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue
npm cache clean --force
npm install
npm run dev
```
