import { SlashCommandBuilder } from "discord.js";
import db from "../../db/db.js";

export const command = {
  data: new SlashCommandBuilder()
    .setName("join-habit")
    .setDescription("Join a habit")
    .addStringOption((option) =>
      option.setName("name").setDescription("Habit name").setRequired(true),
    ),
  async execute(interaction) {
    const name = interaction.options.getString("name");
    const userId = interaction.user.id;
    const stmt = db.prepare(`select * from habits where name = ?`);
    const habitId = stmt.get(name).id;
    console.log(habitId);
    const insert = db.prepare(
      `insert into habit_members (habit_id, user_id, joined_at) values (?, ?, ?)`,
    );
    const result = insert.run(habitId, userId, "2026");
    db.prepare(`insert into check_in (user_id, habit_id) values (?, ?)`).run(
      userId,
      habitId,
    );
    await interaction.reply(`✅ Joined Habit: **${name}**!`);
  },
};
