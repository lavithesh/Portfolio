# PORTFOLIO

*Showcase Your Brilliance, Effortlessly Stand Out*

![last commit](https://img.shields.io/badge/last%20commit-today-brightgreen)  
![typescript](https://img.shields.io/badge/typescript-94.3%25-blue)  
![languages](https://img.shields.io/badge/languages-6-blue)

**Built with the tools and technologies:**

![JSON](https://img.shields.io/badge/-JSON-000000?logo=json&logoColor=white)
![Markdown](https://img.shields.io/badge/-Markdown-000000?logo=markdown&logoColor=white)
![npm](https://img.shields.io/badge/-npm-CB3837?logo=npm&logoColor=white)
![Autoprefixer](https://img.shields.io/badge/-Autoprefixer-DD3735?logo=autoprefixer&logoColor=white)
![PostCSS](https://img.shields.io/badge/-PostCSS-DD3A0A?logo=postcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/-React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/-Vite-646CFF?logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/-ESLint-4B32C3?logo=eslint&logoColor=white)

---

## Table of Contents

- [Overview](#overview)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Usage](#usage)
  - [Testing](#testing)

---

## Overview

**portfolio** is a modern React-based portfolio template crafted for developers seeking a fast, scalable, and stylish showcase platform. Built with TypeScript and optimized using Vite, it offers a seamless development experience combined with a maintainable architecture.

The project integrates **Tailwind CSS** for utility-first styling, enabling rapid UI customization, and includes a theme context for effortless light/dark mode toggling. Additionally, it features an **AI-powered background removal service**, allowing users to enhance images directly within the portfolio.

Whether you're customizing your personal site or exploring advanced frontend techniques, gp-portfolio provides a robust foundation for creating engaging, high-performance developer portfolios.

**Why portfolio?**

This project aims to deliver a sleek, efficient, and customizable portfolio platform for developers. The core features include:

- 🚀 **Fast development** setup with Vite, React, and TypeScript for rapid iteration and optimized builds.
- 🎨 **Utility-first styling** with Tailwind CSS and PostCSS for consistent, maintainable design.
- 🌗 **Theme management** with context for seamless light/dark mode toggling.
- 🖼 **Integrated background removal service** for high-quality image editing.
- 📦 **Scalable architecture** supporting future enhancements and integrations.

---


## Contact email and Portfolio AI

- **Email:** The form submits via FormSubmit AJAX to `lavithesh7@gmail.com`. Send a test from the deployed site, confirm the FormSubmit activation email in Gmail, then submit again and verify receipt. Check spam if the activation message is missing.
- **AI:** The Vite frontend calls `/api/chat`, a Vercel Node.js Function. Add `GEMINI_API_KEY` as a server environment variable in the Vercel project, then redeploy. Use Gemini 3.5 Flash-Lite in a Google AI Studio project with the free tier and billing disabled to avoid charges. For local end-to-end testing, use Vercel Dev with the server environment configured. Plain Vite serves the frontend alone.
- The assistant sends portfolio questions and up to three prior exchanges to Gemini. Provider quotas apply. The function's additional request limits are per running instance.
