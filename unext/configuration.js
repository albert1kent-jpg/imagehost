window.hypercredit_configuration_version='1.37.1';
if (window.JOS && typeof window.JOS.registerVersion == 'function') {
	 window.JOS.registerVersion(window.JOS.self)('config')(window.hypercredit_configuration_version)(); 
}
    let fontName = "Arial";
    let fonts = [
  {
    "name": "Arial",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Arial/Arial-Regular.ttf",
    "weight": 400
  },
  {
    "name": "Arial",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Arial/Arial-SemiBold.ttf",
    "weight": 500
  },
  {
    "name": "Arial",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Arial/Arial-Bold.ttf",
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
    "*.Global": "globalConfig",
    "LOANOFFER.ERROR_MODELV2": "loanOfferScreenConfig_errorModelV2",
    "*.EducationOnboardingScreen": "educationOnboardingScreenConfig"
  },
  "mainConfig": {
    "globalConfig": {
      "fontSize": {
        "#ref": [
          "masterConfig.themes.TypoGraphy.fontBaseSize"
        ]
      },
      "primaryColor": {
        "#ref": [
          "masterConfig.themes.Colors.primaryColor"
        ]
      },
      "selectedColorTransprant": "#1AE03C31",
      "backgroundDisabled": {
        "#ref": [
          "masterConfig.themes.Colors.backgroundDisabled"
        ]
      },
      "productName": [
        "Online Course"
      ],
      "buttonV2DisabledColor": {
        "#js-expr": [
          "\n              let color = rc('masterConfig.themes.Colors.primaryColor')\n              var disabledcolor = color.concat(\"4D\")\n              disabledcolor;\n            "
        ]
      },
      "buttonV2SecondaryDisabledColor": {
        "#js-expr": [
          "\n              let color = rc('masterConfig.themes.Colors.secondaryColor')\n              var disabledcolor = color.concat(\"4D\")\n              disabledcolor;\n            "
        ]
      },
      "merchantFontUrl": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Arial/Arial-Bold.ttf",
      "lenderList": [],
      "enableConfigLenders": false,
      "secondaryColor": {
        "#ref": [
          "masterConfig.themes.Colors.secondaryColor"
        ]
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
      "enableProfileEditCheck": true,
      "enableNewAPIEndpoint": true,
      "lenders": [
        [
          "EARLY_SALARY",
          "AVANSE",
          "TECHFINO",
          "GRAYQUEST",
          "PROPELLD"
        ]
      ],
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
      "otpVersion": {
        "#js-expr": [
          " var otpVersion = rc('masterConfig.components.otpType')\n              otpVersion;"
        ]
      },
      "disableVerifiedRefIDCheck": true,
      "moduleFlows": {
        "EARLY_SALARY": [
          "KYC_MODULE",
          "REPAYMENT_MODULE",
          "AGREEMENT_MODULE",
          "DOWNPAYMENT_MODULE"
        ]
      },
      "lenderFlowMapping": {
        "TECHFINO": "REDIRECTION_FLOW",
        "GRAYQUEST": "REDIRECTION_FLOW"
      }
    },
    "masterConfig": {
      "themes": {
        "Colors": {
          "secondaryColor": "#5DFF6600",
          "backgroundDisabled": "#4DB7DEEE",
          "primaryColor": "#FF6600"
        },
        "TypoGraphy": {
          "fontBaseSize": 16,
          "fontFamily": "Arial"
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
            "fontColor": "#2D2D2D",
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
        "otpType": "DASHED",
        "dropDownType": "Popup",
        "errorModal": {
          "ErrorMessage": {
            "title": "We’re facing some trouble at this moment",
            "subtitle": "We've securely saved your application Please try after some time"
          }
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
            "step_3": "Additional Information",
            "step_4": "Choose a loan offer",
            "step_5": "Complete Loan Steps",
            "step_6": "Disbursement"
          }
        },
        "buttons": {
          "height": 42,
          "cornerRadius": 4,
          "gradientEnabled": true,
          "isLinearGradient": true,
          "gradientAngle": 90,
          "margin": [
            0,
            0,
            0,
            0
          ],
          "fontColor": "#FFFFFF",
          "fontSize": 14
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
            "visibility": true
          },
          "SubjectCard": {
            "title": "Subject",
            "subTitle": "Give a title to your problem",
            "visibility": false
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
        }
      },
      "screens": {
        "OnboardingScreen": {
          "screenTexts": {
            "text1": "Instantly finance your order with loan EMI offers from multiple lenders.",
            "text2": "Interest (charged by the lender) WILL NOT BE REFUNDED BACK in case of Admission Rejection, Withdrawal or Cancellation."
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
              "ADDRESS_TYPE": true
            },
            "FinancialInfoScreen": {
              "INCOME": true,
              "INCOME_CONSENT": true,
              "EMPLOYMENT_TYPE": true,
              "COMPANY_NAME": true
            }
          },
          "banner": {
            "visibility": true,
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
      "screenDataConfig": {
        "list": [
          "Instantly finance your order with low and zero cost EMI offers from multiple lenders.",
          "Affordable EMIs starting with zero cost"
        ]
      }
    },
    "loanOfferScreenConfig_errorModelV2": {
      "#override": [
        "defaultErrorModelV2",
        {
          "errorMappings": {
            "LOAN_REJECTED": {
              "buttonType": "\"BUTTON\"",
              "buttonText": "Try with Different Applicant"
            },
            "NO_OFFER": {
              "buttonType": "\"BUTTON\"",
              "buttonText": "Try with Different Applicant"
            }
          }
        }
      ]
    },
    "defaultErrorModelV2": {
      "errorMappings": {
        "NO_OFFER": {
          "buttonType": "\"BUTTON\""
        },
        "SYSTEM": {
          "errorTitle": {
            "#js-expr": [
              "var s = rc('masterConfig.components.errorModal.ErrorMessage.title'); \n                 var title1 = s.split(' ').slice(0, 4).join(' ');\n                 title1;"
            ]
          },
          "errorTitle2": {
            "#js-expr": [
              "var s = rc('masterConfig.components.errorModal.ErrorMessage.title'); \n                 var title1 = s.split(' ').slice(4).join(' ');\n                 title1;"
            ]
          },
          "errorSubtitle": {
            "#js-expr": [
              "var s = rc('masterConfig.components.errorModal.ErrorMessage.subtitle'); \n                 var title1 = s.split(' ').slice(0, 5).join(' ');\n                 title1;"
            ]
          },
          "errorSubtitle2": {
            "#js-expr": [
              "var s = rc('masterConfig.components.errorModal.ErrorMessage.subtitle'); \n                 var title1 = s.split(' ').slice(5).join(' ');\n                 title1;"
            ]
          }
        }
      }
    },
    "defaultErrorModel": {
      "componentConfig": {
        "primaryButton": {
          "#override": [
            "defaultButtonV2",
            {
              "dataConfig.text": "Try with Different Applicant"
            }
          ]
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
        "showTenureRemark": false
      },
      "dataConfig": {
        "tenureLabel": "Tenure*"
      }
    },
    "defaultLenderfeatureConfig": {
      "TECHFINO": {
        "lenderFlowName": "REDIRECTION_FLOW"
      },
      "GRAYQUEST": {
        "lenderFlowName": "REDIRECTION_FLOW"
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
    "authFlow": {
      "v3APIEnabled": false
    }
  }
};
      return JSON.stringify(configuration);
      }