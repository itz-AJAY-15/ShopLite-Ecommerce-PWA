# ShopLite – E-commerce Progressive Web Application (PWA)

## 1. Project Overview

ShopLite is a web-based e-commerce application developed using Progressive Web Application (PWA) technologies. It provides users with a simple and user-friendly shopping experience through a responsive interface.

The main objective of this project is to demonstrate how PWA technologies can improve accessibility, reliability, performance, and user experience compared with traditional web applications.

## 2. Objectives

- Develop an e-commerce application using PWA technologies.
- Provide a responsive interface for desktop and mobile devices.
- Enable users to browse, search, and filter products.
- Allow users to add products to a shopping cart and wishlist.
- Support offline access to cached application resources.
- Provide an app-like experience through installation support.

## 3. Technologies Used and Justification

| Technology | Purpose | Justification |
|---|---|---|
| HTML5 | Application structure | Provides semantic and organized web content. |
| CSS3 | Styling and responsive design | Makes the application adaptable to different screen sizes. |
| JavaScript | Application functionality | Supports dynamic product browsing, cart operations, and filtering. |
| Web App Manifest | PWA configuration | Defines the application name, icons, theme colour, and display mode for installation. |
| Service Worker | Offline functionality | Caches important application resources and helps the application work offline. |
| Cache Storage API | Resource caching | Stores application files for faster loading and offline access. |
| Local Storage | Data persistence | Retains cart and wishlist information between browser sessions. |

## 4. Why ShopLite is a Progressive Web Application

ShopLite follows the important characteristics of a Progressive Web Application.

### 4.1 Installability
The Web App Manifest provides application details such as the application name, icons, theme colour, and standalone display mode. This allows supported browsers to offer installation of ShopLite on a user's device.

### 4.2 Offline Accessibility
A Service Worker caches essential application resources. When the internet connection is unavailable, previously cached resources can still be accessed, allowing basic offline use.

### 4.3 Responsive Design
CSS media queries and flexible layouts help ShopLite adapt to different screen sizes, including mobile phones, tablets, and desktops.

### 4.4 Reliable Performance
The Service Worker and Cache Storage API reduce the need to download previously cached resources repeatedly. This improves loading performance and reliability.

### 4.5 App-Like Experience
The standalone display mode allows the installed application to open in an app-like window rather than appearing as a regular browser tab.

### 4.6 Data Persistence
Local Storage is used to retain shopping cart and wishlist information, even after the browser is closed and reopened.

**PWA Justification:** The combination of a Web App Manifest, Service Worker, Cache Storage, responsive design, and browser storage makes ShopLite more than a normal responsive website. These technologies provide installability, offline resource access, reliability, and an app-like user experience.

## 5. Main Features

- Responsive e-commerce homepage.
- Product listing and browsing.
- Product search functionality.
- Category-based product filtering.
- Product price sorting.
- Add and remove products from cart.
- Update product quantities.
- Wishlist functionality.
- Shopping cart and wishlist persistence using Local Storage.
- Service Worker-based resource caching.
- PWA installation support through compatible browsers.

## 6. Project Structure

```text
ShopLite_Ecommerce_PWA/
│
├── index.html
├── styles.css
├── app.js
├── manifest.json
├── service-worker.js
├── icons/
│   ├── icon-192.svg
│   └── icon-512.svg
└── README.md
```

## 7. How to Run the Project

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Run the application using the Live Server extension or another local HTTP server.
4. Open the application in a supported browser.
5. Test product browsing, searching, cart, and wishlist features.
6. Test installation and offline functionality using the browser's PWA and developer tools.

**Note:** Service Workers require a secure context. Localhost is supported for development; public deployment should use HTTPS.

## 8. Testing and Verification

The following tests can be performed:

- Check the responsive layout on mobile and desktop.
- Verify product search and category filtering.
- Test cart and wishlist operations.
- Refresh the page and verify stored cart and wishlist data.
- Check the Web App Manifest in browser developer tools.
- Verify Service Worker registration.
- Test cached resource access after disconnecting the internet.
- Test the installation option in a supported browser.

## 9. Limitations

- The application uses sample product data.
- No real payment gateway is integrated.
- No backend database or server-side user authentication is implemented.
- Checkout is a demonstration feature, not a real order-processing system.
- Offline access is limited to previously cached resources and supported functionality.

## 10. Conclusion

ShopLite demonstrates the development of an e-commerce application using Progressive Web Application technologies. The selected technologies provide responsive design, installation support, offline access to cached resources, improved loading performance, and an app-like experience.

Therefore, ShopLite is a suitable example of how PWA technologies can be applied to an e-commerce business domain while providing many advantages of