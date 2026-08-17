import { SlashCommandBuilder } from "discord.js";
import db from "../../db/db.js";

export const command = {
  data: new SlashCommandBuilder()
    .setName("checkin")
    .setDescription("checkin to your habit")
    .addStringOption((option) =>
      option
        .setName("name")
        .setDescription("Habit name")
        .setRequired(true)
        .setAutocomplete(true),
    ),
  async execute(interaction) {
    const habit = interaction.options.getString("name");
    const userId = interaction.user.id;
    const habitId = db
      .prepare(`select id from habits where name = ?`)
      .get(habit).id;
    console.log(habitId);
    const count = db
      .prepare(`select count from check_in where user_id = ? and habit_id = ?`)
      .get(userId, habitId).count;
    const insert = db.prepare(
      `update check_in set count = ? where habit_id = ? and user_id = ?`,
    );
    //`insert into habit_members (habit_id, user_id, joined_at) values (?, ?, ?)`,
    const result = insert.run(count + 1, habitId, userId);
    await interaction.reply(`Is this your habit ${habitId}`);
  },
  async autocomplete(interaction) {
    const focusedValue = interaction.options.getFocused();
    const habits = db
      .prepare(`select name from habits where name like ?`)
      .all(`%${focusedValue}%`);

    await interaction.respond(
      habits.slice(0, 25).map((h) => ({ name: h.name, value: h.name })),
    );
  },
};
