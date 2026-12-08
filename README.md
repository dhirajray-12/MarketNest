<div align="center">

# MarketNest

**A full-stack marketplace for independent sellers.**  
Browse departments, discover products, and manage listings and orders from one storefront.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](frontend/package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)](frontend/tsconfig.json)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2.0-6DB33F?logo=springboot&logoColor=white)](backend/pom.xml)
[![Java](https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white)](backend/pom.xml)
[![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?logo=mysql&logoColor=white)](#quick-start)

[Tech Stack](#tech-stack) · [Preview](#preview) · [Features](#features) · [Architecture](#architecture) · [Quick start](#quick-start) · [API](#rest-api)

</div>

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, TypeScript 4.9, Redux Toolkit, React Router, Axios |
| **UI** | Tailwind CSS 3, Material UI 5, shadcn-inspired styling |
| **Backend** | Java 17, Spring Boot 4.2.0, Spring MVC, Spring Security, Spring Data JPA, Hibernate |
| **Database** | MySQL 8.4 |
| **Build tools** | Maven Wrapper, npm, Create React App |
| **Optional integrations** | Stripe and Razorpay for payments, Cloudinary for image uploads, SMTP for email, Gemini for the shopping assistant |

## Preview

![MarketNest storefront with navigation, an editorial hero, and the department section](docs/images/marketnest-storefront.png)

## Features

| Feature | What it does |
| --- | --- |
| **Storefront** | Browse departments, search products, and filter or sort catalog results. |
| **Shopping** | Save favorites, manage a cart, and follow orders from your account. |
| **Seller dashboard** | Manage listings, update order status, and review seller reports. |
| **Admin dashboard** | Manage sellers, promotions, and storefront categories. |
| **Responsive UI** | Use the storefront, mobile department menu, and search on narrow and wide screens. |
| **Integrations** | Connect SMTP, Stripe, Razorpay, Cloudinary, and Gemini when those workflows are needed. |

## Architecture

```mermaid
flowchart LR
    UI["React, TypeScript, Redux Toolkit"] -->|"REST and JSON"| API["Spring Boot MVC and Spring Security"]
    API --> Services["Catalog, order, and account services"]
    Services --> JPA["Spring Data JPA"]
    JPA --> DB[("MySQL")]
```

The frontend uses Tailwind CSS and Material UI with shadcn-style storefront components. The API and frontend run as separate processes in development.

## Quick start

Install JDK 17 or newer, Node.js 20 with npm, and MySQL 8. Maven can be installed separately or downloaded by the included Maven Wrapper.

```sh
git clone https://github.com/dhirajray-12/MarketNest.git
cd MarketNest
```

Create a MySQL database named `ecommerce_multi_vendor` and grant your application user access to it. In the backend terminal, set the database connection before starting Spring Boot.

```powershell
$env:DB_HOST = "127.0.0.1"
$env:DB_PORT = "3306"
$env:DB_NAME = "ecommerce_multi_vendor"
$env:DB_USERNAME = "your_mysql_user"
$env:DB_PASSWORD = "your_mysql_password"
cd backend
.\mvnw.cmd spring-boot:run
```

On macOS or Linux, export the same variables and run `./mvnw spring-boot:run` from `backend/`.

In a second terminal at the repository root, run the frontend.

```sh
npm --prefix frontend ci
npm --prefix frontend start
```

Open the [storefront](http://localhost:3000). The [catalog API](http://localhost:5454/products) starts on port 5454. The application creates its tables on first startup. An empty database shows an empty catalog until sellers add products.

### Optional configuration

| Environment variable | Use |
| --- | --- |
| `MARKETNEST_JWT_SECRET` | A private signing string of at least 32 bytes. Set it to keep sessions valid across backend restarts. |
| `MARKETNEST_ADMIN_EMAIL`, `MARKETNEST_ADMIN_PASSWORD` | Bootstrap an admin account by providing a password. The default email is `admin@marketnest.local`. |
| `SPRING_MAIL_HOST`, `SPRING_MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD` | Send email verification and sign-in codes. |
| `STRIPE_API_KEY`, `RAZORPAY_API_KEY`, `RAZORPAY_API_SECRET` | Configure payments for the respective provider. |
| `GEMINI_API_KEY` | Configure the shopping assistant. |
| `REACT_APP_API_URL` | Override the frontend API base URL. |
| `REACT_APP_CLOUDINARY_CLOUD_NAME`, `REACT_APP_CLOUDINARY_UPLOAD_PRESET` | Configure image uploads through a Cloudinary unsigned upload preset. |

Use `frontend/.env.example` as a template for local frontend overrides.

## REST API

| Method | Path | Behavior |
| --- | --- | --- |
| `GET` | `/` | Check that the API responds. |
| `GET` | `/products` | List products with pagination and optional department filters. |
| `GET` | `/products/search?query=shirt` | Search products by a query. |
| `GET` | `/products/{productId}` | Get a product by ID. |

## Project layout

| Path | Contents |
| --- | --- |
| [`frontend/src/customer/`](frontend/src/customer/) | Storefront pages and components |
| [`frontend/src/seller/`](frontend/src/seller/) and [`frontend/src/admin/`](frontend/src/admin/) | Seller and admin dashboards |
| [`backend/src/main/java/com/marketnest/`](backend/src/main/java/com/marketnest/) | REST controllers, services, JPA models, and repositories |
| [`backend/src/main/resources/`](backend/src/main/resources/) | Spring Boot configuration |
| [`docs/images/`](docs/images/) | Storefront preview |

## Build and verify

With the database variables set, run `./mvnw verify` in `backend/` or `mvnw.cmd verify` on Windows. The backend test starts the Spring application context against the configured MySQL database.

After installing frontend dependencies, run `npm --prefix frontend run build` from the repository root to check TypeScript and build the production bundle.

---

Maintained by [Dhiraj Ray](https://github.com/dhirajray-12).
