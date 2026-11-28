const { Events, PermissionsBitField } = require("discord.js");
const guildId_CW = process.env.guildId_CW;
const guildId_RC = process.env.guildId_RC;

module.exports = {
    name: Events.MessageCreate,
    async execute(msg) {
        if (
            (msg.channel.guildId !== guildId_CW &&
                msg.channel.guildId !== guildId_RC) ||
            msg.author.bot
        ) return;

        const guild = msg.client.guilds.cache.get(msg.guildId);
        const member = guild.members.cache.get(msg.author.id);

        for (const messageCommand of msg.client.messageCommands) {
            try {
                if (messageCommand.admin && !member.permissions.has(PermissionsBitField.Flags.Administrator)) continue;
                if (messageCommand.fellow && !member.roles.cache.has('1350641171378081803') && msg.channel.guildId === guildId_CW) continue;
                if (messageCommand.server === "CW" && msg.channel.guildId !== guildId_CW) continue;
                if (messageCommand.server === "RC" && msg.channel.guildId !== guildId_RC) continue;
                const result = await messageCommand.execute(msg);
                if (result) return;
            } catch (error) {
                console.log(`Error checking messageCommand: ${error}`);
            }
        }
    },
};
