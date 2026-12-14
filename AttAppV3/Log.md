121226
-> Managed to get app.get() to work
-> introduced app.post() to push data into the server
-> it is supposed to printout server content on the provided output box and the browser console the display frontend JS data on the VSCode terminal
-> it prints out the strings it got from server.js in the browser console and in the provided text box...which is good
-> it wont print out the data being pushed into the server.
-> the pushed data is suppposed to show up ont the VSCODE terminal but that just returns either undefined or [Object Object]
-> the latter was an improvement afer i moved app.use (express.json()) to its current line.
->fix that API bug, then proceed to SQLite for database
