window.hypercredit_icons_version = '1.47.1';
if (window.JOS && typeof window.JOS.registerVersion == 'function') {
	 window.JOS.registerVersion(window.JOS.self)('icons')(window.hypercredit_icons_version)(); 
}
if (window.JOS && typeof window.JOS.registerVersion == "function"){
  window.JOS.registerVersion(window.JOS.self)("icons")(window.hyperpay_icons_version)();
}
window.getIcons = function () {
  var os = window.__OS;
  var isApp = os ? (os.toLowerCase() == "ios" || os.toLowerCase() == "android") : false ;
  var extension = isApp ? "" : ".png";
  function getImageHost(key){
   var imageHosts = {"imageHost0":"https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/","imageHost10":"https://assets.juspay.in/credit/images/common/","imageHost12":"https://assets.juspay.in/credit/images/unext/"}
   return isApp ? "" : imageHosts[key];
  }
  return JSON.stringify({
jp_arrow_bullet: getImageHost("imageHost0") + "jp_arrowbullet_20240321131551" + extension,
jp_circlechecked: getImageHost("imageHost0") + "jp_radio_20240321134244" + extension,
jp_orange_circlechecked: getImageHost("imageHost0") + "jp_radio_20240321134251" + extension,
jp_filled_square_checkbox: getImageHost("imageHost0") + "jp_checkbox_20240321132950" + extension,
jp_chevron_down: getImageHost("imageHost0") + "jp_arrowdown_20240321132343" + extension,
jp_calendar: getImageHost("imageHost0") + "jp_calendar_20240321131645" + extension,
jp_cross: getImageHost("imageHost0") + "jp_close_20240321133111" + extension,
jp_pencil_edit: getImageHost("imageHost0") + "jp_edit_20240321132831" + extension,
jp_radio_bullet: getImageHost("imageHost0") + "jp_radio_20240321132944" + extension,
jp_download: getImageHost("imageHost0") + "jp_download_20240321134706" + extension,
jp_loader: getImageHost("imageHost10") + "jp_toothsi_loader" + extension,
jp_three_dots: getImageHost("imageHost0") + "jp_dotsvertical_20240321134336" + extension,
jp_merchant_logo: getImageHost("imageHost12") + "jp_edtech" + extension,
jp_eye_show: getImageHost("imageHost10") + "jp_eye_show" + extension,
    jp_eye_hide: getImageHost("imageHost10") + "jp_eye_hide" + extension,
jp_juspay_secured_by_logo: "https://assets.juspay.in/credit/images/common/jp_secured_by_juspay_black.png",
jp_circular_green_tick: "https://assets.juspay.in/credit/images/common/jp_circular_green_tick.png",
jp_chevron_right: "https://assets.juspay.in/credit/images/common/jp_chevron_right_white.png",
jp_magnifying_glass: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpmagnifyingglass_20261229120927.png",
jp_agreement_signed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpagreementsigned_20261229120930.png",
jp_loan_in_process: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jploaninprocess_20261229120938.png",
jp_kyc_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpkyccompleted_20261229120942.png",
jp_mandate_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpmandatecompleted_20261229120957.png",
jp_downpayment_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpdownpaymentcompleted_20261229120949.png",
jp_complete_application: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpcompleteapplication_20261229121012.png",
jp_chevron_right_color: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpchevronrightcolor_20261229121028.png",
jp_chevron_left_color: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/amity/jp_jpchevronleftcolor_20261229121022.png",
jp_searching_offers: "https://albert1kent-jpg.github.io/imagehost/common/jp_searching_offers.svg",
jp_fetch_customer_details: "https://albert1kent-jpg.github.io/imagehost/common/jp_fetch_customer_details.svg",
jp_process_application: "https://albert1kent-jpg.github.io/imagehost/common/jp_process_application.svg",
jp_loan_status: "https://albert1kent-jpg.github.io/imagehost/common/jp_loan_status.svg",
jp_found_offers: "https://albert1kent-jpg.github.io/imagehost/common/jp_found_offers.svg",
jp_searching_lenders: "https://albert1kent-jpg.github.io/imagehost/common/jp_searching_lenders.svg",
jp_found_lenders: "https://albert1kent-jpg.github.io/imagehost/common/jp_found_lenders.svg",

  })
};