const { app, BrowserWindow } = require('electron');

app.whenReady().then(()=>{
    let win = new BrowserWindow({width:600, height:300});
    win.loadFile("index.html");
});