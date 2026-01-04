import express from 'express';
import userRouter from './cfApi/userRouter/userRouter.js';
import db from './database/dbClass.js' ; 
const app = express();

app.use(express.json());
app.get('/', (req, res) => {
    res.send('🚀 Server is running');
});

// mount router
app.use('/user', userRouter);

// start server
app.listen(3000, () => {
    console.log('🚀 Server listening on port 3000');
});
