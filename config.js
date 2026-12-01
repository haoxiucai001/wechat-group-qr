/* ============================================================
 * 站点配置 —— 以后更新群二维码 / 群状态，只需要改这个文件
 *
 * 1. 换群二维码：把新的二维码图片放进 assets/ 目录，
 *    再把下面 image 改成新文件名即可。
 * 2. 群满了：把 status 改成 "full"，页面会自动显示「已满」灰标。
 * 3. 新增群：在 groups 数组里复制一段，改 name / tag / status / image。
 * ============================================================ */
window.SITE_CONFIG = {
  pageTitle: "丧尸围城交流群",
  pageDesc: "扫码加入丧尸围城微信群，和同好一起交流",

  groups: [
    {
      name: "丧尸围城",
      tag: "1群",
      status: "open", // open = 可加入 | full = 已满 | closed = 已关闭
      remark: "长按二维码识别，或截图后用微信「扫一扫」",
      image: "assets/group-qr.png",
      expiry: "群二维码 12月8日前有效"
    }

    // 示例：群满后这样写（把上面那张的 status 改掉即可）
    // {
    //   name: "丧尸围城",
    //   tag: "3群",
    //   status: "full",
    //   remark: "3群已满，请扫码加入其他群",
    //   image: "assets/group-qr-3.png",
    //   expiry: "已满员"
    // }
  ],

  // 社交账号二维码（抖音 / 小红书），同样只需替换 assets 里的图片
  // scheme 是「打开 App」按钮使用的应用协议，一般无需修改
  socials: [
    {
      platform: "抖音",
      account: "@坤哥",
      accountId: "抖音号 1994721636",
      image: "assets/douyin-qr.jpg",
      scheme: "snssdk1128://"
    },
    {
      platform: "小红书",
      account: "坤哥",
      accountId: "小红书号 294671013",
      image: "assets/xiaohongshu-qr.jpg",
      scheme: "xhsdiscover://"
    }
  ],

  notice: "群二维码 7 天内有效。如提示「该群已满」或二维码失效，请等待页面更新后再扫。"
};
