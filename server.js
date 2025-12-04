const express = require("express");
const request = require("request");
const app = express();

// برای جلوگیری از کرش
process.on("uncaughtException", err => console.log(err));
process.on("unhandledRejection", err => console.log(err));

app.get("/", (req, res) => {
    res.send("InternetTV Proxy Server is running OK ✔");
});

// تابع پروکسی
function pipe(url, res) {
    request({
        url: url,
        timeout: 15000,
        headers: {
            "User-Agent": "Mozilla/5.0",
            "Accept": "*/*",
            "Connection": "keep-alive"
        }
    })
        .on("error", () => {
            res.status(500).send("Stream error");
        })
        .pipe(res);
}

// 🟦 نمونه لینک‌های پایدار IRIB (Telewebion)
const IRIB = {
    tv1: "https://d2nvs31859zcd8.cloudfront.net/output/tv1_720p.m3u8",
    tv2: "https://d2nvs31859zcd8.cloudfront.net/output/tv2_720p.m3u8",
    tv3: "https://d2nvs31859zcd8.cloudfront.net/output/tv3_720p.m3u8",
    varzesh: "https://d2nvs31859zcd8.cloudfront.net/output/varzesh_720p.m3u8",
    khabar: "https://d2nvs31859zcd8.cloudfront.net/output/khabar_720p.m3u8",
    amoozesh: "https://d2nvs31859zcd8.cloudfront.net/output/amoozesh_720p.m3u8",
    mostanad: "https://d2nvs31859zcd8.cloudfront.net/output/mostanad_720p.m3u8"
};

// مسیر شبکه‌های داخلی
app.get("/irib/:name", (req, res) => {
    const name = req.params.name;
    if (!IRIB[name]) return res.send("Channel not found");
    pipe(IRIB[name], res);
});

// 🟦 لینک‌های خارجی
app.get("/dw", (req, res) => {
    pipe("https://dwstream4-lh.akamaihd.net/i/dwstream4_live@131329/master.m3u8", res);
});

app.get("/redbull", (req, res) => {
    pipe("https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master_3360.m3u8", res);
});

app.get("/euronews", (req, res) => {
    pipe("https://euronews-euronews-world-1-fr.samsung.wurl.com/manifest/playlist.m3u8", res);
});

// 🟦 پورت Render
const PORT = process.env.PORT || 10000;
app.listen(3000, () => {
    console.log("Server running on port " + PORT);
});
