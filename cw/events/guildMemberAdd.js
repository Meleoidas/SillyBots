const { Events } = require("discord.js");
const { WelcomeEmbed: WelcomeEmbedCW, welcomeChoices: welcomeChoicesCW } = require("../utils/WelcomeEmbedCW.js");
const { WelcomeEmbed: WelcomeEmbedRC, welcomeChoices: welcomeChoicesRC } = require("../utils/WelcomeEmbedRC.js");

const guildId_CW = process.env.guildId_CW;
const guildId_RC = process.env.guildId_RC;

module.exports = {
    name: Events.GuildMemberAdd,
    async execute(member) {
        if (member.guild.id !== guildId_CW && member.guild.id !== guildId_RC) return;

        try {
            if (member.guild.id == guildId_CW) {
                const chat = await member.guild.channels.cache.get("1491470206722244821");
                const hue = await member.guild.channels.cache.get("954509219850248212");

                const hueMsg = await hue.send(`<@${member.user.id}>`);
                hueMsg.delete();

                const embed = new WelcomeEmbedCW(member);
                const msg = await chat.send({
                    content: `_ _ <:sabaEars:1490071805329801326>　<@${member.user.id}>`,
                    embeds: [embed],
                });
                welcomeChoicesCW[embed.index].reactions.forEach((reaction) =>
                    msg.react(reaction),
                );
            } else if (member.guild.id == guildId_RC) {
                const chat = await member.guild.channels.cache.get("1574672210856116234");
                const hue = await member.guild.channels.cache.get("1574671942378590320");

                const hueMsg = await hue.send(`<@${member.user.id}>`);
                hueMsg.delete();

                const embed = new WelcomeEmbedRC(member);
                const msg = await chat.send({
                    content: `_ _ <:sabaEars:1490071805329801326>　<@${member.user.id}>`,
                    embeds: [embed],
                });
                welcomeChoicesRC[embed.index].reactions.forEach((reaction) =>
                    msg.react(reaction),
                );
            }
        } catch (error) {
            console.log(`Error welcoming members: ${error}`);
        }
    },
};
