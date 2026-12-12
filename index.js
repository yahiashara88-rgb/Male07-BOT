const fs = require("fs");
const { login } = require("@dongdev/fca-unofficial");

const BOT_NAME = process.env.BOT_NAME || "Thragg"; // يمكنك تغييره إلى Krillin من Railway

let appState;
if (process.env.FB_APPSTATE) {
  appState = JSON.parse(process.env.FB_APPSTATE);
} else if (fs.existsSync("./appstate.json")) {
  appState = JSON.parse(fs.readFileSync("./appstate.json", "utf8"));
} else {
  console.error("لم يتم العثور على FB_APPSTATE أو appstate.json");
  process.exit(1);
}

login({ appState }, (err, api) => {
  if (err) {
    console.error("فشل تسجيل الدخول بالكوكيز:", err);
    return;
  }

  api.setOptions({ listenEvents: true, selfListen: false });
  console.log(`[${BOT_NAME}] متصل ويعمل الآن...`);

  api.listenMqtt((err, event) => {
    if (err) return console.error(err);
    if (event.type === "message" && event.body) {
      const msg = event.body.trim().toLowerCase();

      if (msg === "ping") {
        api.sendMessage(`pong! معك البوت ${BOT_NAME} على Railway`, event.threadID);
      }

      // أمر لتغيير كنية البوت داخل المحادثة أو المجموعة الحالية
      if (msg === "!تفعيل_الاسم") {
        const botID = api.getCurrentUserID();
        api.changeNickname(BOT_NAME, event.threadID, botID, (err) => {
          if (err) return api.sendMessage("تعذر تغيير الكنية في هذه المحادثة.", event.threadID);
          api.sendMessage(`تم تعيين اسمي في المحادثة إلى: ${BOT_NAME}`, event.threadID);
        });
      }
    }
  });
});
