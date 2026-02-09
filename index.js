const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hi!')
})

app.post('/calc', (req, res) => {
    const data = req.body;

    const numa = data?.numa;
    const numb = data?.numb;

    if (numa == undefined || !Number.isFinite(data.numa)){
        res.send(`ERROR! ${numa} is not a valid number!`)
    }

    if (numb == undefined || !Number.isFinite(numb)){
        res.send(`ERROR! ${numb} is not a valid number!`)
    }

    res.send(numa + numb);
})

app.listen(port, () => {
    console.log(`View: http://localhost:${port}/`)
    console.log(`Example app listening on port ${port}`)
})
