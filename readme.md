
<h1>The Golden Cup</h1>
A Node.js and Express.js web application built with EJS templates to showcase a drinks shop.
The website includes pages for shop details, product listings, customer registration, and a customer survey.

<h2>Technologies Used:</h2>

[![HTML5][HTML5-shield]][HTML5-url]
[![CSS3][CSS3-shield]][CSS3-url]
[![JavaScript][JavaScript-shield]][JavaScript-url]
[![Node.js][NodeJS-shield]][NodeJS-url]
[![Express.js][Express-shield]][Express-url]
[![EJS][EJS-shield]][EJS-url]

[HTML5-shield]: https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white
[HTML5-url]: https://developer.mozilla.org/en-US/docs/Glossary/HTML5

[CSS3-shield]: https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white
[CSS3-url]: https://developer.mozilla.org/en-US/docs/Web/CSS

[JavaScript-shield]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[JavaScript-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript

[NodeJS-shield]: https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white
[NodeJS-url]: https://nodejs.org/

[Express-shield]: https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white
[Express-url]: https://expressjs.com/

[EJS-shield]: https://img.shields.io/badge/EJS-8BC34A?style=for-the-badge&logo=ejs&logoColor=white
[EJS-url]: https://ejs.co/



<h2>Set up Instructions</h2>

### 1. Initialize the Project
Open your terminal in the project folder and run:

```
npm init
npm install express
npm install ejs
```

### 2. Start the Server
Run the following command to start the server:

```
node index.js
```

### 3. Open in Browser
Once the server is running, open your browser and go to:

```
http://localhost:8000
```
---

## Routes Explained

| Route       | Method | Description                                                    |
| ----------- | ------ | -------------------------------------------------------------- |
| `/`         | GET    | Displays the home page with the shop name and welcome message. |
| `/about`    | GET    | Lists branch locations with manager names and addresses.       |
| `/register` | GET    | Displays a basic registration form (data not stored).          |
| `/search`   | GET    | Placeholder search page for future development.                |
| `/survey`   | GET    | Shows the customer survey form.                                |
| `/survey_result`   | POST   | Processes the survey responses and displays them neatly.       |


A single stylesheet located at `public/styles.css` provides consistent styling across all pages, ensuring a simple and clean layout.

<h2>Photos of Web Pages</h2>
<img src="assets/photo1.jpg" width="500">
<img src="assets/photo4.jpg"  width="500">
<img src="assets/photo3.jpg"  width="500">
<img src="assets/photo2.jpg"  width="500">