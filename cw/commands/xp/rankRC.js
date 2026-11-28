const { SlashCommandBuilder, InteractionContextType } = require("discord.js");
const { UserRc } = require("../../../db.js");
const { RankEmbed, getRank } = require("../../utils/LevelEmbedRC.js")

module.exports = {
    server: "RC",
    data: new SlashCommandBuilder()
        .setName("rank")
        .setDescription("Check your rank")
        .setContexts(InteractionContextType.Guild),
    async execute(interaction) {

        let user = await UserRc.findOne({ id: interaction.user.id });
        if (!user) {
            user = new UserRc({ id: interaction.user.id });
            user.save();
        }

        const rank = await getRank(user);
        let embed = new RankEmbed(user, rank);

        interaction.reply({
            embeds: [embed]
        });
    },
};
