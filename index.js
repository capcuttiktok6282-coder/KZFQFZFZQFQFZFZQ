const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

const ROLE_NOUVEAU = 'ID_ROLE_NOUVEAU';
const ROLE_BOOSTER = 'ID_ROLE_BOOSTER';
const SALON_LOGS = 'ID_SALON_LOGS';

client.on('guildMemberAdd', async (member) => {
    await member.roles.add(ROLE_NOUVEAU);

    const channel = member.guild.channels.cache.get(SALON_LOGS);
    if (channel) {
        channel.send(`🎉 ${member.user.tag} a rejoint le serveur !`);
    }
});

client.on('guildMemberUpdate', async (oldMember, newMember) => {
    if (!oldMember.premiumSince && newMember.premiumSince) {
        await newMember.roles.add(ROLE_BOOSTER);

        const channel = newMember.guild.channels.cache.get(SALON_LOGS);
        if (channel) {
            channel.send(`🚀 ${newMember.user.tag} vient de booster le serveur !`);
        }
    }
});

client.login(process.env.TOKEN);
