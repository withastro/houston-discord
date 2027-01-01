import { SlashCommandBuilder } from '@discordjs/builders';
import type { Command } from '../types';
import { getDefaultEmbed } from '../utils/embeds.js';

const command: Command = {
	data: new SlashCommandBuilder().setName('repro').setDescription('Ask for a minimal reproduction of an issue'),
	async execute(client) {
		const embed = getDefaultEmbed()
			.setTitle('🔍 Help us reproduce your issue')
			.setDescription(
				"A minimal reproduction makes it much easier for us to investigate and fix your issue. Here's how to share one:"
			)
			.addFields(
				{
					name: '🚀 Create a reproduction',
					value:
						'[Start a new project on astro.new →](https://astro.new/)\nAll you need is a GitHub account, no local setup required!',
				},
				{
					name: '✂️ Keep it minimal',
					value:
						"Only include the code needed to reproduce the issue. Don't copy your whole project — remove anything unrelated.",
				},
				{
					name: '📚 Learn more',
					value:
						'[Creating minimal reproductions →](https://docs.astro.build/en/guides/troubleshooting/#creating-minimal-reproductions)',
				}
			)
			.setFooter({ text: 'Houston, we have a reproduction! 🔍' });

		return client.reply({
			embeds: [embed.toJSON()],
		});
	},
};

export default command;
