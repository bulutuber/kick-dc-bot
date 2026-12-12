const { Client, GatewayIntentBits } = require('discord.js');
const WebSocket = require('ws');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const KICK_CHATROOM_ID = 'BURAYA_KICK_ID_YAZ'; 
const DISCORD_CHANNEL_ID = 'BURAYA_DISCORD_KANAL_ID_YAZ'; 

client.once('ready', () => {
  // Botu aktif ama çevrimdışı (görünmez) moda alır
  client.user.setStatus('invisible');
  
  console.log(`${client.user.tag} görünmez modda aktif edildi!`);
  connectKick();
});

function connectKick() {
  const ws = new WebSocket('wss://ws-us2.pusher.com/app/32cbd69e4b950bf97679?protocol=7&client=js&version=8.4.0-rc2&flash=false');

  ws.on('open', () => {
    console.log('Kick sohbetine baglanildi.');
    ws.send(JSON.stringify({
      event: 'pusher:subscribe',
      data: { auth: '', channel: `chatrooms.${KICK_CHATROOM_ID}.v2` }
    }));
  });

  ws.on('message', async (rawData) => {
    const parsed = JSON.parse(rawData);
    if (parsed.event === 'App\\Events\\ChatMessageEvent') {
      const msgData = JSON.parse(parsed.data);
      const sender = msgData.sender.username;
      const text = msgData.content;

      const channel = client.channels.cache.get(DISCORD_CHANNEL_ID);
      if (channel) {
        channel.send(`**${sender}:** ${text}`).catch(console.error);
      }
    }
  });

  setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ event: 'pusher:ping', data: {} }));
    }
  }, 30000);
}

client.login(process.env.MTU4MTQ1NjkwNjgzMTI3NDA2Nw.GsIZqO.kc2jTQFiPBf3o-VOH-U9dPFXhjfJ6MSLQdY7Ww);
