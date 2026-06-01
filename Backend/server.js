
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();


const app = express();

app.get('/', (req, res) => {
    res.send('Hello Sourabh , How can i help you!');
});

app.get('/api/v1/user', (req, res) => {

    const user = [
        {
            "id": 1,
            "name": "Sourabh Soni",
            "email": "sourabh@example.com",
            "phone": "+91-9876543210",
            "role": "Admin",
            "status": "Active"
        },
        {
            "id": 2,
            "name": "Rahul Sharma",
            "email": "rahul@example.com",
            "phone": "+91-9876543211",
            "role": "User",
            "status": "Active"
        },
        {
            "id": 3,
            "name": "Priya Verma",
            "email": "priya@example.com",
            "phone": "+91-9876543212",
            "role": "Manager",
            "status": "Inactive"
        },
        {
            "id": 4,
            "name": "Amit Kumar",
            "email": "amit@example.com",
            "phone": "+91-9876543213",
            "role": "User",
            "status": "Pending"
        }
    ];
    res.json(user);
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`);
});