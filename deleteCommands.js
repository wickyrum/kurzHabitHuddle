import { REST, Routes } from "discord.js";
import config from "./config.json" with { type: "json" };

const rest = new REST().setToken(config.token);

async function deleteCommands() {
  try {
    await rest.delete(
      Routes.applicationGuildCommand(
        config.clientId,
        config.guildId,
        "1536323856355303448", // <-- replace with the ID you want to delete, from [GUILD] list
      ),
    );
    console.log("Successfully deleted guild command");
  } catch (err) {
    console.error("Failed to delete guild command:", err);
  }

  try {
    await rest.delete(
      Routes.applicationCommand(
        config.clientId,
        "1522863035360870451", // <-- replace with the ID you want to delete, from [GLOBAL] list
      ),
    );
    console.log("Successfully deleted global command");
  } catch (err) {
    console.error("Failed to delete global command:", err);
  }
}

deleteCommands();
