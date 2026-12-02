/* ===== YPJapan サイト設定ファイル（ここだけ変えればサイト全体に反映されます） =====
   変更したいときは Claude に「〇〇を変えて」と伝えるだけでOKです。 */
window.YPJ_CONFIG = {

  /* 開業記念キャンペーン（10%OFF）の表示
     true = 表示する / false = サイト全体から消す */
  showGrandOpeningOffer: true,

  /* 予約リクエストの送り先（WhatsApp） */
  whatsappLink: "https://wa.me/qr/MFFF6YIVUYVVK1",

  /* 決済（Square）。請求書はSquareの管理画面からお客様へ送ります。
     将来サイト上の支払いボタンを付けるときは、ここにSquareの決済リンクを入れます（今は未接続）。 */
  payment: {
    provider: "Square",
    paymentLinks: {
      // "Private Day Experience": "https://square.link/...",
    }
  }
};
