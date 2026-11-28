const { toggleRole } = require("../utils/toggleRole.js");
const guildId_CW = process.env.guildId_CW;
const guildId_RC = process.env.guildId_RC;

module.exports = {
    customId: "fishbutton",
    async execute(interaction) {
        let roleId;
        if(interaction.guild.id === guildId_CW) roleId = "1490094788916150292";
        else if (interaction.guild.id === guildId_RC) roleId = "1576030321747558500";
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
