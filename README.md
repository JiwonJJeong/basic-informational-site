# basic-informational-site
This project uses Node.js to serve and route basic HTML files from the server-side based on requested URL. I also reimplemented the routing with Express in the express branch.

# Achieved Learning Goals
* **Basic http request handling**: Studied documentation to learn how to create HTTP server, access request URL, and set local host port.
* **Working with files using Node**: Used fs module to read files and send to HTTP response.
* **Running Node.js scripts**: Created simple scripts to shorten commands for running index.js with Node and running with watch mode.
* **Using a backend framework**: Used Express to simplify routing code in express branch.

# Start-up Guide
1) Run the program with Node installed

In Shell:
```
node index.js
```
or use the script in Shell:
```
node --run start
```

2) Go to [the server on port 8080](http://localhost:8080) on your browser.

# Personal Takeaways
* .env code should not have a space around "="
* Express needs absolute file paths for sending files
