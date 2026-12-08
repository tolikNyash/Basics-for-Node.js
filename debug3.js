const express = require('express');
const app = express();

app.use(express.json());

app.use((req, res, next) =>{
    console.log('Новый запрос:', req.method);
next();
});

app.post('/test', (req, res)=>{
    res.json({received: req.body});
});


 app.listen(3001, ()=> console.log('debug на: 3001'));
