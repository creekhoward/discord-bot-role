import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const TOKEN = process.env.TOKEN;
const GUILD_ID = process.env.GUILD_ID;
const ROLE_ID = process.env.ROLE_ID;

// WooCommerce will send POST requests here
app.post("/assign", async (req, res) => {
  try {
    const buyerDiscordId = req.body.discord_id;
    if (!buyerDiscordId) return res.status(400).send("No discord_id provided");

    await fetch(`https://discord.com/api/guilds/${GUILD_ID}/members/${buyerDiscordId}/roles/${ROLE_ID}`, {
      method: "PUT",
      headers: { Authorization: `Bot ${TOKEN}` }
    });

    res.send("✅ Role assigned!");
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Failed to assign role");
  }
});

app.listen(3000, () => console.log("Bot server running on port 3000"));
