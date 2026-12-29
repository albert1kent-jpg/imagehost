window.hypercredit_icons_version = '1.18.1';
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
   var imageHosts = {"imageHost0":"https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/","imageHost11":"https://assets.juspay.in/credit/images/common/"}
   return isApp ? "" : imageHosts[key];
  }
  return JSON.stringify({
jp_arrow_bullet: getImageHost("imageHost0") + "jp_right_arrow03_0e8943_20260422164435" + extension,
jp_circlechecked: getImageHost("imageHost0") + "jp_radio_selected01_0e8943_20260422164448" + extension,
jp_merchant_logo: getImageHost("imageHost0") + "jp_zebfastzeb_20260413113325" + extension,
jp_orange_circlechecked: getImageHost("imageHost0") + "jp_square_checkbox01_0e8943_20260422164441" + extension,
jp_filled_square_checkbox: getImageHost("imageHost0") + "jp_square_checkbox01_0e8943_20260422164441" + extension,
jp_chevron_down: getImageHost("imageHost0") + "jp_arrow_down01_0e8943_20260422164522" + extension,
jp_calendar: getImageHost("imageHost0") + "jp_calendar01_0e8943_20260422164510" + extension,
jp_cross: getImageHost("imageHost0") + "jp_close_button01_0e8943_20260422164503" + extension,
jp_pencil_edit: getImageHost("imageHost0") + "jp_edit01_0e8943_20260422164517" + extension,
jp_radio_bullet: getImageHost("imageHost0") + "jp_radio_selected01_0e8943_20260422164448" + extension,
jp_download: getImageHost("imageHost0") + "jp_download01_0e8943_20260422164457" + extension,
jp_three_dots: getImageHost("imageHost11") + "jp_menu_dots" + extension,
jp_eye_show: getImageHost("imageHost0") + "jp_show01_0e8943_20260422164534" + extension,
jp_eye_hide: getImageHost("imageHost0") + "jp_hidden01_0e8943_20260422164529" + extension,
jp_edtech: getImageHost("imageHost0") + "jp_zebfastzeb_20260413113325" + extension,
    jp_mock_lender: getImageHost("imageHost11") + "jp_tvs_credit_logo" + extension,
jp_juspay_secured_by_logo: "https://assets.juspay.in/credit/images/common/jp_secured_by_juspay_black.png",
jp_circular_green_tick: "https://assets.juspay.in/credit/images/common/jp_circular_green_tick.png",
jp_chevron_right: "https://assets.juspay.in/credit/images/common/jp_chevron_right_white.png",
jp_magnifying_glass: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpmagnifyingglass_20261229122319.png",
jp_agreement_signed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpagreementsigned_20261229122327.png",
jp_loan_in_process: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jploaninprocess_20261229122331.png",
jp_kyc_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpkyccompleted_20261229122336.png",
jp_mandate_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpmandatecompleted_20261229122339.png",
jp_downpayment_completed: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpdownpaymentcompleted_20261229122352.png",
jp_complete_application: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpcompleteapplication_20261229122358.png",
jp_chevron_right_color: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpchevronrightcolor_20261229122403.png",
jp_chevron_left_color: "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/zebrs/jp_jpchevronleftcolor_20261229122408.png",
jp_searching_offers: "https://albert1kent-jpg.github.io/imagehost/common/jp_searching_offers.svg",
jp_fetch_customer_details: "https://albert1kent-jpg.github.io/imagehost/common/jp_fetch_customer_details.svg",
jp_process_application: "https://albert1kent-jpg.github.io/imagehost/common/jp_process_application.svg",
jp_loan_status: "https://albert1kent-jpg.github.io/imagehost/common/jp_loan_status.svg",
jp_found_offers: "https://albert1kent-jpg.github.io/imagehost/common/jp_found_offers.svg",
jp_searching_lenders: "https://albert1kent-jpg.github.io/imagehost/common/jp_searching_lenders.svg",
jp_found_lenders: "https://albert1kent-jpg.github.io/imagehost/common/jp_found_lenders.svg",

  })
};