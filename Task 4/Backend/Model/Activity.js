const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
    domain: String,
    time: Number
});

module.exports = mongoose.model('Activity', ActivitySchema);
