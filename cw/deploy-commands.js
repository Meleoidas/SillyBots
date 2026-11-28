const { REST, Routes } = require("discord.js");
const dotenv = require("dotenv");
const fs = require("node:fs");
const path = require("node:path");

dotenv.config();
const token = process.env.TOKEN_CW;
const clientId = process.env.clientId_CW;
const guildId_CW = process.env.guildId_CW;
const guildId_RC = process.env.guildId_RC;

const commandsCW = [];
const commandsRC = [];
const foldersPath = path.join(__dirname, "commands");
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs
        .readdirSync(commandsPath)
        .filter((file) => file.endsWith(".js"));
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        if ("data" in command && "execute" in command) {
            if (command.server == "CW" || !command.server) commandsCW.push(command.data.toJSON());
            if (command.server == "RC" || !command.server) commandsRC.push(command.data.toJSON());
        } else {
            console.log(
                `[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`,
            );
        }
    }
}

const rest = new REST().setToken(token);

(async () => {
    try {
        console.log(
            `Started refreshing ${commandsCW.length} + ${commandsRC.length} application (/) commands.`,
        );

        // The put method is used to fully refresh all commands in the guild with the current set
        const dataCW = await rest.put(
            Routes.applicationGuildCommands(clientId, guildId_CW),
            // Routes.applicationCommands(clientId),
            { body: commandsCW },
        );

        const dataRC = await rest.put(
            Routes.applicationGuildCommands(clientId, guildId_RC),
            // Routes.applicationCommands(clientId),
            { body: commandsRC },
        );

        console.log(
            `Successfully reloaded ${dataCW.length} + ${dataRC.length} application (/) commands.`,
        );
    } catch (error) {
        console.error(error);
    }
})();
