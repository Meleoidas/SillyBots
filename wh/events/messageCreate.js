
const { Events } = require("discord.js");
const guildId = process.env.guildId_WH;

module.exports = {
    name: Events.MessageCreate,
    async execute(msg) {
        if (msg.channel.guildId !== guildId || msg.author.bot) return;

        for (const messageCommand of msg.client.messageCommands) {
            try {
                const result = await messageCommand.execute(msg);
                if (result) return;
            } catch (error) {
                console.log(`Error checking messageCommand: ${error}`);
            }
        }
    },
};
