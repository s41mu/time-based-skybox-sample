const HIRU = 1
const YUUGATA = 2
const YORU = 3
function setSkybox(option) {
    if ($.state.skybox === option) return
    $.setStateCompat("this", "hiru", option === HIRU)
    $.setStateCompat("this", "yuugata", option === YUUGATA)
    $.setStateCompat("this", "yoru", option === YORU)
    $.state.skybox = option
}

// スクリプトを実行する環境によらず日本時刻を取得する関数
function getJSTDate() {
  const date = new Date();

  // Etc/GMT-9の時刻へ変換 (時差+9時間)
  date.setTime(date.getTime() + 3600000 * 9);

  return {
    timezone: "Etc/GMT-9",
    hours: date.getUTCHours(),
    minutes: date.getUTCMinutes(),
    seconds: date.getUTCSeconds(),
  };
}

$.onStart(() => {
    $.state.skybox = null
})

$.onUpdate(deltaTime => {
    const now = getJSTDate()

    if (now.hours >= 6 && now.hours < 16) { // 6時〜16時
        setSkybox(HIRU)

    } else if (now.hours >= 16 && now.hours < 19) { // 16時〜19時
        setSkybox(YUUGATA)

    } else { // それ以外の時間
        setSkybox(YORU)
    }
})
