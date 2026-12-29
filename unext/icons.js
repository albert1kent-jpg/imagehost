window.hypercredit_icons_version = '1.37.1';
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
   var imageHosts = {"imageHost0":"https://assets.juspay.in/credit/images/unext/","imageHost7":"https://assets.juspay.in/credit/images/common/"}
   return isApp ? "" : imageHosts[key];
  }
  return JSON.stringify({
jp_arrow_bullet: getImageHost("imageHost0") + "jp_arrow_bullet" + extension,
jp_circlechecked: getImageHost("imageHost0") + "jp_circlechecked" + extension,
jp_edtech: getImageHost("imageHost0") + "jp_edtech" + extension,
jp_orange_circlechecked: getImageHost("imageHost0") + "jp_radio_bullet" + extension,
jp_filled_square_checkbox: getImageHost("imageHost0") + "jp_filled_square_checkbox" + extension,
jp_chevron_down: getImageHost("imageHost0") + "jp_chevron_down" + extension,
jp_calendar: getImageHost("imageHost0") + "jp_calendar" + extension,
jp_cross: getImageHost("imageHost7") + "jp_grey_cross" + extension,
jp_pencil_edit: getImageHost("imageHost0") + "jp_pencil_edit" + extension,
jp_radio_bullet: getImageHost("imageHost0") + "jp_radio_bullet" + extension,
jp_download: getImageHost("imageHost0") + "jp_download" + extension,
jp_three_dots: getImageHost("imageHost7") + "jp_menu_dots" + extension,
jp_eye_show: getImageHost("imageHost7") + "jp_eye_show" + extension,
jp_eye_hide: getImageHost("imageHost7") + "jp_eye_hide" + extension,
jp_merchant_logo: getImageHost("imageHost0") + "jp_edtech" + extension,
    jp_mock_lender: getImageHost("imageHost7") + "jp_propel_id" + extension,
jp_juspay_secured_by_logo: "https://assets.juspay.in/credit/images/common/jp_secured_by_juspay_black.png",
jp_circular_green_tick: "https://assets.juspay.in/credit/images/common/jp_circular_green_tick.png",
jp_chevron_right: "https://assets.juspay.in/credit/images/common/jp_chevron_right_white.png",
jp_magnifying_glass: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpmagnifyingglass_20261229123450.png",
jp_agreement_signed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpagreementsigned_20261229123454.png",
jp_loan_in_process: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jploaninprocess_20261229123459.png",
jp_kyc_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpkyccompleted_20261229123504.png",
jp_mandate_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpmandatecompleted_20261229123509.png",
jp_downpayment_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpdownpaymentcompleted_20261229123514.png",
jp_complete_application: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpcompleteapplication_20261229123519.png",
jp_chevron_right_color: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpchevronrightcolor_20261229123524.png",
jp_chevron_left_color: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/unext/jp_jpchevronleftcolor_20261229123529.png",
jp_searching_offers: "https://albert1kent-jpg.github.io/imagehost/common/jp_searching_offers.svg",
jp_fetch_customer_details: "https://albert1kent-jpg.github.io/imagehost/common/jp_fetch_customer_details.svg",
jp_process_application: "https://albert1kent-jpg.github.io/imagehost/common/jp_process_application.svg",
jp_loan_status: "https://albert1kent-jpg.github.io/imagehost/common/jp_loan_status.svg",
jp_found_offers: "https://albert1kent-jpg.github.io/imagehost/common/jp_found_offers.svg",
jp_searching_lenders: "https://albert1kent-jpg.github.io/imagehost/common/jp_searching_lenders.svg",
jp_found_lenders: "https://albert1kent-jpg.github.io/imagehost/common/jp_found_lenders.svg",

  })
};