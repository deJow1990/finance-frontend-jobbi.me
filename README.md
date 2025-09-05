<div align="center">
  <a href="https://nextjs.org">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png">
      <img alt="Next.js logo" src="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_light_background.png" height="128">
    </picture>
  </a>
  <h1>Next.js</h1>

<a href="https://vercel.com"><img alt="Vercel logo" src="https://img.shields.io/badge/MADE%20BY%20Vercel-000000.svg?style=for-the-badge&logo=Vercel&labelColor=000"></a>
<a href="https://www.npmjs.com/package/next"><img alt="NPM version" src="https://img.shields.io/npm/v/next.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://github.com/vercel/next.js/blob/canary/license.md"><img alt="License" src="https://img.shields.io/npm/l/next.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://github.com/vercel/next.js/discussions"><img alt="Join the community on GitHub" src="https://img.shields.io/badge/Join%20the%20community-blueviolet.svg?style=for-the-badge&logo=Next.js&labelColor=000000&logoWidth=20"></a>

</div>

# Finance Frontend 💸

Frontend de la aplicación de finanzas personales, construido con **Next.js 15**, **TypeScript**, **TailwindCSS** y **shadcn/ui**.  
Permite gestionar ingresos, gastos, categorías y visualizar KPIs en gráficos interactivos.

---

## 🚀 Requisitos previos

- [Node.js](https://nodejs.org/) >= 18
- [npm](https://www.npmjs.com/) >= 9
- Acceso a la [Finance API](https://github.com/deJow1990/finance-api-jobbi.me) (NestJS) ya levantada

---

## 📦 Instalación

Clonar el repositorio:

```bash
git clone https://github.com/deJow1990/finance-frontend-jobbi.me.git
cd finance-frontend
```

Instalar dependencias
``` bash
npm install
```

---

## ⚙️ Configuración
Crear un archivo .env en la raíz del proyecto con las variables necesarias:
``` bash
# URL base de la API NestJS
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

---

## ▶️ Levantar la app
Modo desarrollo
``` bash
npm run dev
```