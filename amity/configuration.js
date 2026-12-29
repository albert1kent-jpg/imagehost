window.hypercredit_configuration_version='1.47.1';
if (window.JOS && typeof window.JOS.registerVersion == 'function') {
	 window.JOS.registerVersion(window.JOS.self)('config')(window.hypercredit_configuration_version)(); 
}
    let fontName = "Raleway";
    let fonts = [
  {
    "name": "Raleway",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Raleway/Raleway-Regular.ttf",
    "weight": 400
  },
  {
    "name": "Raleway",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Raleway/Raleway-SemiBold.ttf",
    "weight": 500
  },
  {
    "name": "Raleway",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Raleway/Raleway-Bold.ttf",
    "weight": 700
  }
];

    if(window.JBridge && typeof window.JBridge.loadFonts === 'function') {
    window.JBridge.loadFonts(fonts);
    }

    window.getMerchantConfig = function () {
      var configuration = {
  "context": [
    ""
  ],
  "componentMapping": {
    "*.Global": "globalConfig"
  },
  "mainConfig": {
    "globalConfig": {
      "steps": [
        {
          "stepText": "Personal Information",
          "stepName": "PERSONAL_INFORMATION"
        },
        {
          "stepText": "Financial Information",
          "stepName": "FINANCIAL_INFORMATION"
        },
        {
          "stepText": "Additional Information",
          "stepName": "ADDITIONAL_INFORMATION"
        },
        {
          "stepText": "Choose a Loan Offer",
          "stepName": "CHOOSE_LOAN_OFFER"
        },
        {
          "stepText": "Complete loan Steps",
          "stepName": "COMPLETE_LOAN_STEPS"
        },
        {
          "stepText": "Disbursement",
          "stepName": "LOAN_DISBURSEMENT"
        }
      ],
      "primaryColor": {
        "#ref": [
          "masterConfig.themes.Colors.primaryColor"
        ]
      },
      "backgroundDisabled": {
        "#ref": [
          "masterConfig.themes.Colors.backgroundDisabled"
        ]
      },
      "productName": [
        "Education"
      ],
      "buttonV2DisabledColor": {
        "#ref": [
          "masterConfig.themes.Colors.buttonDisableColor"
        ]
      },
      "fontSize": {
        "#ref": [
          "masterConfig.themes.TypoGraphy.fontBaseSize"
        ]
      },
      "merchantFontUrl": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/HKGrotesk/HKGrotesk-Bold.ttf",
      "fontSizeH1": {
        "#js-expr": [
          " rc('globalConfig.fontSize') + 14"
        ]
      },
      "lenderList": [],
      "otpVersion": {
        "#js-expr": [
          "var boxedVersion = rc('masterConfig.components.otp.Boxed')\n             var dashedVersion = rc('masterConfig.components.otp.Dashed')\n             var otpVersion;\n             if(boxedVersion) {otpVersion = \"BOXED\"} else {otpVersion = \"DASHED\"};\n             otpVersion;"
        ]
      },
      "enableConfigLenders": false,
      "secondaryColor": {
        "#ref": [
          "masterConfig.themes.Colors.secondaryColor"
        ]
      },
      "fontBold": {
        "type": "FontName",
        "value": {
          "#js-expr": [
            "  var fontType = rc('masterConfig.themes.TypoGraphy.fontFamily');\n      fontType + \"-Bold\";"
          ]
        }
      },
      "fontSemiBold": {
        "type": "FontName",
        "value": {
          "#js-expr": [
            "  var fontType = rc('masterConfig.themes.TypoGraphy.fontFamily');\n      fontType + \"-SemiBold\";"
          ]
        }
      },
      "fontMedium": {
        "type": "FontName",
        "value": {
          "#js-expr": [
            "  var fontType = rc('masterConfig.themes.TypoGraphy.fontFamily');\n      fontType + \"-SemiBold\";"
          ]
        }
      },
      "fontRegular": {
        "type": "FontName",
        "value": {
          "#js-expr": [
            "  var fontType = rc('masterConfig.themes.TypoGraphy.fontFamily');\n      fontType + \"-Regular\";"
          ]
        }
      },
      "inputFlowOrder": [
        {
          "screenType": "PERSONAL_INFORMATION_SCREEN",
          "title": "About you",
          "templateType": {
            "TemplateType": "CarouselForm",
            "TemplateValue": [
              "PAN",
              "FIRST_NAME",
              "MIDDLE_NAME",
              "LAST_NAME"
            ]
          }
        },
        {
          "screenType": "PERSONAL_INFORMATION_SCREEN",
          "title": "About you",
          "templateType": {
            "TemplateType": "CarouselForm",
            "TemplateValue": [
              "E_MAIL",
              "GENDER",
              "DATE_OF_BIRTH",
              "BORROWER_RELATION"
            ]
          }
        },
        {
          "screenType": "PERSONAL_INFORMATION_SCREEN",
          "title": "Residence",
          "templateType": {
            "TemplateType": "CarouselForm",
            "TemplateValue": [
              "ADDRESS_TYPE",
              "PIN"
            ]
          }
        },
        {
          "screenType": "FINANCIAL_INFORMATION_SCREEN",
          "title": "Work & income",
          "templateType": {
            "TemplateType": "CarouselForm",
            "TemplateValue": [
              "EMPLOYMENT_TYPE",
              "INCOME",
              "INCOME_CONSENT",
              "COMPANY_NAME"
            ]
          }
        }
      ],
      "lenders": [
        [
          "AVANSE",
          "GRAYQUEST",
          "TECHFINO",
          "EARLY_SALARY"
        ]
      ],
      "selectedColorTransprant": {
        "#ref": [
          "masterConfig.themes.Colors.buttonDisableColor"
        ]
      },
      "enableProfileEditCheck": true,
      "enableNewAPIEndpoint": true,
      "isVerifyAddressFlow": true,
      "disableVerifiedRefIDCheck": true,
      "eligibilityAmount": 500
    },
    "masterConfig": {
      "themes": {
        "Colors": {
          "primaryColor": "#1a325d",
          "secondaryColor": "#1a1a325d",
          "buttonDisableColor": "#1a325d4d",
          "backgroundDisabled": "#ffffff"
        },
        "TypoGraphy": {
          "fontBaseSize": 16,
          "fontFamily": "Raleway"
        }
      },
      "components": {
        "textBox": {
          "cornerRadius": 6,
          "margin": [
            0,
            0,
            0,
            0
          ],
          "disabledStateColor": "#979797",
          "inputText": {
            "fontColor": "#ed0e0e",
            "width": 175,
            "fontSize": 24,
            "margin": [
              0,
              3,
              0,
              0
            ],
            "padding": [
              0,
              0,
              0,
              0
            ]
          }
        },
        "otp": {
          "Boxed": false,
          "Dashed": true
        },
        "errorModal": {
          "ErrorMessage": {
            "title": "We’re facing some trouble at this moment",
            "subtitle": "We've securely saved your application Please try after some time"
          }
        },
        "buttons": {
          "height": 42,
          "cornerRadius": 5,
          "gradientEnabled": true,
          "isLinearGradient": true,
          "gradientAngle": 180,
          "margin": [
            0,
            0,
            0,
            0
          ],
          "fontColor": "#FFFFFF",
          "fontSize": 14
        },
        "lenderDetailsCard": {
          "shadow": {
            "spread": 0.5,
            "blur": 6,
            "opacity": 0.2,
            "hOffset": 0,
            "vOffset": 0,
            "color": "#D9D9D7"
          },
          "higherApprovalTag": {
            "color": "#27BC5C",
            "text": "Higher Approval Rate"
          }
        },
        "stepPopUp": {
          "steps": {
            "step_1": "Personal Information",
            "step_2": "Financial Information",
            "step_3": "Choose a Loan Offer",
            "step_4": "Complete KYC Verification",
            "step_5": "Set up Auto-repayment",
            "step_6": "Make Advance Payment",
            "step_7": "Agree to Loan Agreement",
            "step_8": "Disbursement"
          }
        },
        "dropDown": {
          "Modal": false,
          "Popup": true
        },
        "datePicker": {
          "card": {
            "width": 14
          }
        },
        "createTicket": {
          "Card": {
            "title": "Raise an issue",
            "subTitle": "This ticket will help us to identify the issue that \n you are facing and solve efficiently",
            "TitleSize": {
              "#ref": [
                "globalConfig.fontSizeA_22"
              ]
            },
            "SubtitleSize": {
              "#ref": [
                "globalConfig.fontSizeA_13"
              ]
            },
            "visibility": true,
            "fontStyle": {
              "#ref": [
                "globalConfig.fontSemiBold.value"
              ]
            }
          },
          "SubjectCard": {
            "title": "Subject",
            "subTitle": "Give a title to your problem",
            "TitleSize": {
              "#ref": [
                "globalConfig.fontSizeA_22"
              ]
            },
            "SubtitleSize": {
              "#ref": [
                "globalConfig.fontSizeA_13"
              ]
            },
            "visibility": false,
            "fontStyle": {
              "#ref": [
                "globalConfig.fontSemiBold.value"
              ]
            }
          },
          "background": "#FFFFFF",
          "padding": [
            23,
            16,
            23,
            18
          ],
          "margin": [
            16,
            0,
            16,
            32
          ]
        },
        "inputFields": {
          "type": "box"
        }
      },
      "screens": {
        "OnboardingScreen": {
          "screenTexts": {
            "text1": "Instantly finance your order with loan EMI offers from multiple lenders.",
            "text2": "Affordable EMIs starting with zero cost."
          }
        },
        "loanOfferScreen": {
          "warningMesages": {
            "creditScoreText": "Trying multiple lenders will decrease your credit score and chances of getting a loan.",
            "lenderExhaustText": "You already tried with these lenders",
            "navigateOfferText": "Please navigate to Loan Offers tab to proceed",
            "noOfferCardText": "Sorry we could not fetch offers from selected lenders, please select from the below lenders for offers"
          },
          "noOfferLayout": {
            "rejectMessage": "Rejected",
            "kycRejectMessage": "Rejected",
            "userAbortMessage": "Aborted",
            "processingMessage": "Waiting for Offers",
            "defaultMessage": "No Offers Available"
          }
        },
        "applicationCompleteScreen": {
          "messageTitle": {
            "success": "Purchase successful.",
            "processing": "Loan Approved!",
            "agent_flow": "You have selected a loan offer."
          },
          "messageSubtitle": {
            "success": "",
            "processing": "Your purchase will be initiated shortly",
            "agent_flow": "Share the link with customer to\ncomplete the next steps"
          }
        },
        "OfferScreen": {
          "tabLayout": {
            "tabHeight": 34,
            "tabWidth": 150,
            "LoanOfferText": "Loan Offers",
            "MoreLendersText": "More Lenders"
          }
        },
        "InformationScreen": {
          "inputFields": {
            "PersonalInfoScreen1": {
              "PAN": true,
              "FIRST_NAME": true,
              "MIDDLE_NAME": true,
              "LAST_NAME": true,
              "E_MAIL": true,
              "DATE_OF_BIRTH": true,
              "GENDER": true,
              "PIN": false,
              "ADDRESS_TYPE": false
            },
            "PersonalInfoScreen2": {
              "PAN": false,
              "FIRST_NAME": false,
              "MIDDLE_NAME": false,
              "LAST_NAME": false,
              "E_MAIL": false,
              "DATE_OF_BIRTH": false,
              "GENDER": false,
              "PIN": true,
              "ADDRESS_TYPE": true,
              "BORROWER_RELATION": true
            },
            "FinancialInfoScreen": {
              "INCOME": true,
              "INCOME_CONSENT": true,
              "EMPLOYMENT_TYPE": true,
              "COMPANY_NAME": true
            }
          },
          "banner": {
            "visibility": false,
            "title": "Welcome!",
            "subtitle": "Please share below information to help us fetch the best offer for you…"
          }
        }
      },
      "controls": {
        "EnableBureauFlow": true,
        "EnablePanMatchFlow": true
      }
    },
    "educationOnboardingScreenConfig": {
      "screenUIConfig": {
        "bottomBar": {
          "lenderListContainer": {
            "background": "#F8F8F8"
          }
        }
      }
    },
    "defaultTabLayout": {
      "uiConfig": {
        "tabslayout": {
          "leftTab": {
            "backgroundSelect": {
              "#ref": [
                "globalConfig.primaryColor"
              ]
            },
            "leftTabText": {
              "color": "#ffffff"
            }
          },
          "rightTab": {
            "backgroundSelect": {
              "#ref": [
                "globalConfig.primaryColor"
              ]
            },
            "rightTabText": {
              "color": "#ffffff"
            }
          }
        }
      }
    },
    "defaultLenderDetails": {
      "uiConfig": {
        "higherApprovalRatevisibility": false,
        "showTenureRemark": false,
        "iframeThresholdWidth": 1000
      },
      "dataConfig": {
        "tenureLabel": "Tenure*"
      }
    },
    "consentScreenCardV2": {
      "#override": [
        "defaultCardV2",
        {
          "uiConfig.mainText.title.fontStyle": {
            "#ref": [
              "globalConfig.fontSemiBold.value"
            ]
          },
          "uiConfig.mainText.title.margin": [
            18,
            0,
            0,
            6
          ],
          "uiConfig.outerPadding": [
            0,
            4,
            16,
            8
          ],
          "uiConfig.mainText.subTitle.margin": [
            18,
            0,
            0,
            6
          ],
          "uiConfig.mainText.subTitle.width": "MATCH_PARENT",
          "uiConfig.mainText.padding": [
            20,
            10,
            0,
            8
          ],
          "uiConfig.cardState.visibility.subtitle": true,
          "dataConfig.title": "Get offers from these lender(s)",
          "uiConfig.mainText.title.textSize": {
            "#ref": [
              "globalConfig.fontSizeLarge"
            ]
          },
          "dataConfig.subTitle": "Eligible lenders and their tentative offers summary (subjected to change) based on lender’s criteria. Maximum EMI tenure will depend on course tenure"
        }
      ]
    },
    "defaultLenderfeatureConfig": {
      "GRAYQUEST": {
        "lenderFlowName": "LIGHT_TOUCH_FLOW"
      },
      "TECHFINO": {
        "lenderFlowName": "LIGHT_TOUCH_FLOW"
      }
    },
    "authFlow": {
      "v3APIEnabled": false
    },
    "informationScreenConfig": {
      "showCalenderIcon": true
    }
  }
};
      return JSON.stringify(configuration);
      }