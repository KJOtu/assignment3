# Krutarth Joshi - Assignment Tracker

Assignment Tracker website made with Express, EJS, MongoDB and Bootstrap

Live site: https://assignment3-77g2.onrender.com

- server.js - starts the server
- config/app.js - sets up Express, the EJS views, the public folder, the routes and the database connection
- config/db.js - database address, read from the .env file
- models/assignment.js - Mongoose schema for an assignment
- routes/index.js - home page routes
- routes/assignment.js - list, add, edit and delete routes
- views/index.ejs - home page
- views/Assignments/list.ejs - list of assignments
- views/Assignments/add.ejs - add form
- views/Assignments/edit.ejs - edit form
- views/error.ejs - error page
- views/partials/header.ejs - top of every page, loads Bootstrap, Font Awesome and my CSS
- views/partials/main_nav.ejs - navigation bar
- views/partials/footer.ejs - footer
- public/Content/app.css - my own styles
- public/Script/app.js - script that runs when a page loads
- .env - database username and password (not uploaded to GitHub)
- Project Plan.docx - project plan

## Code Sources

- Bootstrap: https://getbootstrap.com
- Font Awesome: https://fontawesome.com
- dotenv: https://www.npmjs.com/package/dotenv
- updateOne and deleteOne (Mongoose): https://mongoosejs.com/docs/api/model.html
- confirm() for the delete message (MDN Web Docs): https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm
