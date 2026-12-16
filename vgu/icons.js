window.hypercredit_icons_version = '1.11.1';
if (window.JOS && typeof window.JOS.registerVersion == 'function') {
    window.JOS.registerVersion(window.JOS.self)('icons')(window.hypercredit_icons_version)();
}
if (window.JOS && typeof window.JOS.registerVersion == "function") {
    window.JOS.registerVersion(window.JOS.self)("icons")(window.hyperpay_icons_version)();
}
window.getIcons = function () {
    var os = window.__OS;
    var isApp = os ? (os.toLowerCase() == "ios" || os.toLowerCase() == "android") : false;
    var extension = isApp ? "" : ".png";
    function getImageHost(key) {
        var imageHosts = { "imageHost0": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/images/vgu/", "imageHost2": "https://assets.juspay.in/credit/images/common/", "imageHost14": "https://assets.juspay.in/credit/images/unext/", "imageHost12":"https://assets.juspay.in/credit/images/vgu/" }
        return isApp ? "" : imageHosts[key];
    }
    return JSON.stringify({
        jp_arrow_bullet: getImageHost("imageHost0") + "jp_right_arrow03_811812_20250124123115" + extension,
        jp_circlechecked: getImageHost("imageHost0") + "jp_radio_selected01_811812_20250124123126" + extension,
        jp_edtech: getImageHost("imageHost2") + "jp_juspay_powered" + extension,
        jp_orange_circlechecked: getImageHost("imageHost0") + "jp_square_checkbox01_811812_20250124123119" + extension,
        jp_filled_square_checkbox: getImageHost("imageHost0") + "jp_square_checkbox01_811812_20250124123119" + extension,
        jp_chevron_down: getImageHost("imageHost0") + "jp_arrow_down01_811812_20250124123155" + extension,
        jp_calendar: getImageHost("imageHost0") + "jp_calendar01_811812_20250124123142" + extension,
        jp_cross: getImageHost("imageHost0") + "jp_close_button01_811812_20250124123138" + extension,
        jp_pencil_edit: getImageHost("imageHost0") + "jp_edit01_811812_20250124123149" + extension,
        jp_radio_bullet: getImageHost("imageHost0") + "jp_radio_selected01_811812_20250124123126" + extension,
        jp_download: getImageHost("imageHost0") + "jp_download01_811812_20250124123133" + extension,
        jp_three_dots: getImageHost("imageHost0") + "jp_threedot01_811812_20250124123213" + extension,
        jp_eye_hide: getImageHost("imageHost0") + "jp_hidden01_811812_20250124123201" + extension,
        jp_eye_show: getImageHost("imageHost0") + "jp_show01_811812_20250124123206" + extension,
        jp_merchant_logo: getImageHost("imageHost14") + "jp_edtech" + extension,
        jp_mock_lender: getImageHost("imageHost2") + "jp_finz" + extension,
        jp_juspay_secured_by_logo: getImageHost("imageHost2") + "jp_secured_by_juspay_black" + extension,
        jp_circular_green_tick: getImageHost("imageHost2") + "jp_circular_green_tick" + extension,
        jp_chevron_right: getImageHost("imageHost2") + "jp_chevron_right_white" + extension,
        jp_magnifying_glass: getImageHost("imageHost12") + "jp_magnifying_glass" + extension,
        jp_agreement_signed: getImageHost("imageHost12") + "jp_agreement_signed" + extension,
        jp_loan_in_process: getImageHost("imageHost12") + "jp_loan_in_process" + extension,
        jp_kyc_completed: getImageHost("imageHost12") + "jp_kyc_completed" + extension,
        jp_mandate_completed: getImageHost("imageHost12") + "jp_mandate_completed" + extension,
        jp_downpayment_completed: getImageHost("imageHost12") + "jp_downpayment_completed" + extension,
        jp_complete_application: getImageHost("imageHost12") + "jp_complete_application" + extension,
        jp_fetch_customer_details: "https://assets.juspay.in/credit/images/vgu/jp_fetch_customer_details.svg",
        jp_process_application: "https://assets.juspay.in/credit/images/vgu/jp_process_application.svg",
        jp_loan_status: "https://assets.juspay.in/credit/images/vgu/jp_loan_status.svg",
        jp_chevron_right_color: getImageHost("imageHost12") + "jp_chevron_right_color" + extension,
        jp_chevron_left_color: getImageHost("imageHost12") + "jp_chevron_left_color" + extension,
        jp_searching_offers: "https://assets.juspay.in/credit/images/vgu/jp_searching_offers.svg",
        jp_found_offers: "https://assets.juspay.in/credit/images/vgu/jp_found_offers.svg",
        jp_searching_lenders: "https://assets.juspay.in/credit/images/vgu/jp_searching_lenders.svg",
        jp_found_lenders: "https://assets.juspay.in/credit/images/vgu/jp_found_lenders.svg",

    })
};