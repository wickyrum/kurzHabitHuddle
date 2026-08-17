import { SlashCommandBuilder } from "discord.js";
import db from "../../db/db.js";

export const command = {
  data: new SlashCommandBuilder()
    .setName("add-habit")
    .setDescription("Create a new habit")
    .addStringOption((option) =>
      option.setName("name").setDescription("Habit name").setRequired(true),
    ),
  async execute(interaction) {
    const name = interaction.options.getString("name");
    const userId = interaction.user.id;
    const insert = db.prepare(
      `insert into habits (name, created_by) values (?, ?)`,
    );
    const result = insert.run(name, userId);

    db.prepare(
      `insert into habit_members (habit_id, user_id) values (?, ?)`,
    ).run(result.lastInsertRowid, userId);
    db.prepare(`insert into check_in (user_id, habit_id) values (?, ?)`).run(
      userId,
      result.lastInsertRowid,
    );
    console.log(result.lastInsertRowid);
    await interaction.reply(`✅ Habit **${name}** created!`);
  },
};
