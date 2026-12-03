import 'dotenv/config';
import express from 'express';
import {
  ButtonStyleTypes,
  InteractionResponseFlags,
  InteractionResponseType,
  InteractionType,
  MessageComponentTypes,
  verifyKeyMiddleware,
} from 'discord-interactions';
import { getRandomEmoji, DiscordRequest } from './utils.js';
import { getShuffledOptions, getResult } from './game.js';


import { Client, GatewayIntentBits } from 'discord.js';

// Create Discord client
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// Listen for messages
client.on('messageCreate', async (message) => {

  // Ignore messages sent by bots
  if (message.author.bot) return;

  // Check if message contains keyword
  if (message.content.toLowerCase().includes('reimu')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'oh my god did someone say reimu???? <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://i.redd.it/u97zim1bcnkb1.png']
    });

  }

  if (message.content.toLowerCase().includes('trapper')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'oh my god did someone say the trapper???? <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://static0.thegamerimages.com/wordpress/wp-content/uploads/2023/04/collage-maker-30-apr-2023-07-57-am-3950.jpg']
    });

  }

  if (message.content.toLowerCase().includes('otz' || 'otzdarva')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'oh my god did someone say otz???? <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://i.ytimg.com/vi/4eV9Ij7yD7U/maxresdefault.jpg']
    });

  }

  if (message.content.toLowerCase().includes('odds')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'oh my god did someone say otz???? <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://i.ytimg.com/vi/4eV9Ij7yD7U/maxresdefault.jpg']
    });

  }
  

  if (message.content.toLowerCase().includes('marisa')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'oh my god did someone say marisa???? <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://i.redd.it/wzo3rhu9gd551.jpg']
    });

  }

  if (message.content.toLowerCase().includes('magic')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'oh my god did someone say magic???? <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://i.imgur.com/I4vD5cc.jpeg']
    });

  }

  if (message.content.toLowerCase().includes('touhou')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'OH MY GOD STOP POSTING ABOUT TOUHOU!!!! <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://i.imgur.com/GggIJeA.jpeg']
    });

  }

  if (message.content.toLowerCase().includes('epic')) {

    await message.react('1010402059272605696');

    // Send a message with an image
    await message.channel.send({
      content: 'oh my god did someone say epic???? <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696> <:tylerpog:1010402059272605696>',
      files: ['https://i.pinimg.com/236x/63/81/f7/6381f79a64457a594bd5a610a2667d6f.jpg']
    });

  }

});

// Log in to Discord
client.login(process.env.BOT_TOKEN);

// Create an express app
const app = express();
// Get port, or default to 3000
const PORT = process.env.PORT || 3000;
// To keep track of our active games
const activeGames = {};
/**
 * Interactions endpoint URL where Discord will send HTTP requests
 * Parse request body and verifies incoming requests using discord-interactions package
 */
app.post('/interactions', verifyKeyMiddleware(process.env.PUBLIC_KEY), async function (req, res) {
  // Interaction id, type and data
  const { id, type, data } = req.body;

  /**
   * Handle verification requests
   */
  if (type === InteractionType.PING) {
    return res.send({ type: InteractionResponseType.PONG });
  }

  /**
   * Handle slash command requests
   * See https://discord.com/developers/docs/interactions/application-commands#slash-commands
   */
  if (type === InteractionType.APPLICATION_COMMAND) {
    const { name } = data;

    // "test" command
    if (name === 'test') {
      // Send a message into the channel where command was triggered from
      return res.send({
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data: {
          flags: InteractionResponseFlags.IS_COMPONENTS_V2,
          components: [
            {
              type: MessageComponentTypes.TEXT_DISPLAY,
              // Fetches a random emoji to send from a helper function
              content: `hello world ${getRandomEmoji()}`
            }
          ]
        },
      });
    }


    console.error(`unknown command: ${name}`);
    return res.status(400).json({ error: 'unknown command' });
  }

  console.error('unknown interaction type', type);
  return res.status(400).json({ error: 'unknown interaction type' });
});

app.listen(PORT, () => {
  console.log('Listening on port', PORT);
});
