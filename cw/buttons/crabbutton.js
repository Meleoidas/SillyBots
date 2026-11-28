const { toggleRole } = require("../utils/toggleRole.js");
const guildId_CW = process.env.guildId_CW;
const guildId_RC = process.env.guildId_RC;

module.exports = {
    customId: "crabbutton",
    async execute(interaction) {
        let roleId;
        if(interaction.guild.id === guildId_CW) roleId = "1490094792099631294";
        else if (interaction.guild.id === guildId_RC) roleId = "1576030326050787358";
        if (await toggleRole(interaction.member, roleId)) {
            await interaction.reply({
                content: `-# °‧⠀**Enabled**⠀<@&${roleId}>⠀ !͟!`,
                ephemeral: true,
            });
        } else {
            await interaction.reply({
                content: `-# °‧⠀**Disabled**⠀<@&${roleId}>⠀ !͟!`,
                ephemeral: true,
            });
        }
    },
};
