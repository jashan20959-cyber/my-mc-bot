const mineflayer = require('mineflayer');
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bot Online Hai!'));
app.listen(3000, () => console.log('Web Server Ready'));

function createBot() {
    const bot = mineflayer.createBot({
        host: 'MeowQack.aternos.me', // Yahan apna IP likho
        port: 63023,
        username: 'Batak'
    });
    bot.on('login', () => console.log('Bot login ho gaya!'));
    bot.on('end', () => setTimeout(createBot, 5000));
}
createBot();

