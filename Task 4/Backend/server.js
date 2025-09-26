const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Activity = require('./models/Activity');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/time-tracker');

app.post('/track', async (req, res) => {
    const { domain, time } = req.body;

    let activity = await Activity.findOne({ domain });
    if (activity) {
        activity.time += time;
    } else {
        activity = new Activity({ domain, time });
    }
    await activity.save();
    res.sendStatus(200);
});

app.get('/report', async (req, res) => {
    const data = await Activity.find();
    res.json(data);
});

app.listen(4000, () => {
    console.log('Backend running on http://localhost:4000');
});
