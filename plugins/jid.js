// ============================================
// 🌸 JID - 𝗛𝗔𝗦𝗦𝗔𝗡-𝗠𝗗
// 👑 Developer: ʜᴀssᴀɴ-ᴍᴅ
// 💖 Girl Power Mode: ON
// ============================================

const { mishu } = require('../mishu');

mishu({
    pattern: "jid",
    alias: ["id", "chatid", "gjid"],
    desc: "🌸 Get full JID of current chat (Queen Only)",
    category: "owner",
    react: "🌸",
    filename: __filename
}, async (mishu, mek, m, { from, isGroup, isOwner, isCreator, reply, sender }) => {
    try {
        if (!isOwner && !isCreator) {
            return reply(`🌸 Only 𝗛𝗔𝗦𝗦𝗔𝗡 can use this! 💖`);
        }

        if (isGroup) {
            return reply(`👥 *Group JID:*\n\`\`\`${from}\`\`\``);
        } else {
            return reply(`👤 *User JID:*\n\`\`\`${sender}\`\`\``);
        }

    } catch (e) {
        console.error("🌸 JID Error:", e);
        reply(`⚠️ Error: ${e.message}`);
    }
});

console.log('🌸 𝗛𝗔𝗦𝗦𝗔𝗡-𝗠𝗗 - JID plugin loaded! 💖');
