window.hypercredit_configuration_version='1.11.1';
if (window.JOS && typeof window.JOS.registerVersion == 'function') {
	 window.JOS.registerVersion(window.JOS.self)('config')(window.hypercredit_configuration_version)(); 
}
    let fontName = "HKGrotesk";
    let fonts = [
  {
    "name": "HKGrotesk",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/HKGrotesk/HKGrotesk-Regular.ttf",
    "weight": 400
  },
  {
    "name": "HKGrotesk",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/HKGrotesk/HKGrotesk-SemiBold.ttf",
    "weight": 500
  },
  {
    "name": "HKGrotesk",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/HKGrotesk/HKGrotesk-Bold.ttf",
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
      "primaryColor": {
        "#ref": [
          "masterConfig.themes.Colors.primaryColor"
        ]
      },
      "productName": [
        "Education"
      ],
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
          "rc('masterConfig.components.otp').toUpperCase();"
        ]
      },
      "inputFieldLabels": {
        "PAN": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.PAN"
          ]
        },
        "PIN": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.PIN"
          ]
        },
        "INCOME": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.INCOME"
          ]
        },
        "FIRST_NAME": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.FIRST_NAME"
          ]
        },
        "MIDDLE_NAME": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.MIDDLE_NAME"
          ]
        },
        "LAST_NAME": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.LAST_NAME"
          ]
        },
        "DATE_OF_BIRTH": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.DATE_OF_BIRTH"
          ]
        },
        "E_MAIL": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.E_MAIL"
          ]
        },
        "FATHER_NAME": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.FATHER_NAME"
          ]
        },
        "ADDRESS_TYPE": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.ADDRESS_TYPE"
          ]
        },
        "GENDER": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.GENDER"
          ]
        },
        "EMPLOYMENT_TYPE": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.EMPLOYMENT_TYPE"
          ]
        },
        "INCOME_CONSENT": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.INCOME_CONSENT"
          ]
        },
        "COMPANY_NAME": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.COMPANY_NAME"
          ]
        },
        "EDUCATION_QUALIFICATION": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.EDUCATION_QUALIFICATION"
          ]
        },
        "BORROWER_RELATION": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.BORROWER_RELATION"
          ]
        },
        "MARITAL_STATUS": {
          "#ref": [
            "masterConfig.screens.InformationScreen.labels.MARITAL_STATUS"
          ]
        }
      },
    //   "inputFlowOrder": {
    //     "#js-expr": [
    //       "const inputFields = rc('masterConfig.screens.InformationScreen.inputFields');\n    const inputFlowOrder = [];\n    const screenTypeMapping = {\n      PersonalInfoScreen1: 'PERSONAL_INFORMATION_SCREEN',\n      PersonalInfoScreen2: 'PERSONAL_INFORMATION_SCREEN',\n      FinancialInfoScreen: 'FINANCIAL_INFORMATION_SCREEN'\n    };\n    \n    \n    const allTemplateValues = new Set();\n    \n    for (const screenTypeKey in inputFields) {\n      const templateValue = new Set();\n      const inputValues = inputFields[screenTypeKey];\n      const screenType = screenTypeMapping[screenTypeKey];\n      \n      for (const field in inputValues) {\n        if (inputValues[field]) {\n          if (!allTemplateValues.has(field)) {\n            templateValue.add(field);\n            allTemplateValues.add(field);\n          }\n        }\n      }\n      \n      if (templateValue.size > 0) {\n        inputFlowOrder.push({\n          screenType: screenType,\n          templateType: {\n            TemplateType: 'FormInputs',\n            TemplateValue: [...templateValue]\n          }\n        });\n      }\n    }\n    \n    inputFlowOrder;"
    //     ]
    //   },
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
              "DATE_OF_BIRTH"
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
      "card": {
        "disabledTextColor": "#828282"
      },
      "button": {
        "height": {
          "#ref": [
            "masterConfig.components.buttons.height"
          ]
        },
        "cornerRadius": {
          "#ref": [
            "masterConfig.components.buttons.cornerRadius"
          ]
        },
        "textSize": {
          "#ref": [
            "masterConfig.components.buttons.fontSize"
          ]
        },
        "textColor": {
          "#ref": [
            "masterConfig.components.buttons.fontColor"
          ]
        },
        "isLinearGradient": {
          "#ref": [
            "masterConfig.components.buttons.isLinearGradient"
          ]
        },
        "gradientAngle": {
          "#ref": [
            "masterConfig.components.buttons.gradientAngle"
          ]
        }
      },
      "enableProfileEditCheck": {
        "#ref": [
          "masterConfig.controls.enableProfileEditCheck"
        ]
      },
      "isPayInXFlow": {
        "#ref": [
          "masterConfig.controls.isPayInXFlow"
        ]
      },
      "isVerifyAddressFlow": {
        "#ref": [
          "masterConfig.controls.isVerifyAddressFlow"
        ]
      },
      "banner": {
        "title": "Welcome!",
        "subtitle": "Please share below information to help us fetch the best offer for you.."
      },
      "lenders": [
        [
          "EARLY_SALARY",
          "GRAYQUEST",
          "FINZ",
          "PROPELLD"
        ]
      ],
      "lenderFlowMapping": {
        "GRAYQUEST": "REDIRECTION_FLOW"
      }
    },
    "masterConfig": {
      "themes": {
        "Colors": {
          "primaryColor": "#ac344b",
          "secondaryColor": "#5dac344b"
        },
        "TypoGraphy": {
          "fontBaseSize": 16,
          "fontFamily": "HKGrotesk"
        }
      },
      "components": {
        "otp": "Boxed",
        "buttons": {
          "height": 42,
          "cornerRadius": 5,
          "isLinearGradient": true,
          "gradientAngle": 180,
          "fontColor": "#FFFFFF",
          "fontSize": 14
        }
      },
      "screens": {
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
          "labels": {
            "PAN": {
              "hintText": "10 Digit PAN",
              "cardTitle": "Applicant's PAN",
              "cardSubtitle": "Enter PAN number for verification",
              "summaryScreenLabel": "PAN Number",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "PIN": {
              "hintText": "6 Digit Pincode",
              "cardTitle": "Pincode",
              "cardSubtitle": "Enter PIN code as per Aadhaar",
              "summaryScreenLabel": "Residence Pincode",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "INCOME": {
              "hintText": "0",
              "cardTitle": "Net Monthly Income",
              "cardSubtitle": "Enter your monthly take-home income",
              "summaryScreenLabel": "Net Monthly Income",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "FIRST_NAME": {
              "hintText": "First Name",
              "cardTitle": "Applicant's Name",
              "cardSubtitle": "Enter applicant's name as per Aadhaar",
              "summaryScreenLabel": "First Name",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "MIDDLE_NAME": {
              "hintText": "Middle Name (Optional)",
              "cardTitle": "Applicant's Middle Name",
              "cardSubtitle": "Enter applicant's middle name as per Aadhaar",
              "summaryScreenLabel": "Middle Name",
              "cardSubtitleVisibility": false,
              "cardVisibility": false
            },
            "LAST_NAME": {
              "hintText": "Last Name",
              "cardTitle": "Applicant's Last Name",
              "cardSubtitle": "Enter applicant's last name as per Aadhaar",
              "summaryScreenLabel": "Last Name",
              "cardSubtitleVisibility": false,
              "cardVisibility": false
            },
            "DATE_OF_BIRTH": {
              "hintText": "DD-MM-YYYY",
              "cardTitle": "Applicant's Date of Birth",
              "cardSubtitle": "Enter DOB as per Aadhaar",
              "summaryScreenLabel": "DOB",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "E_MAIL": {
              "hintText": "example@email.com",
              "cardTitle": "Applicant's Email Id",
              "cardSubtitle": "Enter applicant's email to continue",
              "summaryScreenLabel": "Email",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "FATHER_NAME": {
              "hintText": "Father's Name",
              "cardTitle": "Applicant's Father Name",
              "cardSubtitle": "Enter applicant's father name to continue",
              "summaryScreenLabel": "Father Name",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "ADDRESS_TYPE": {
              "hintText": "",
              "cardTitle": "Applicant's Address Type",
              "cardSubtitle": "Enter applicant's address type to continue",
              "summaryScreenLabel": "Resident Type",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "GENDER": {
              "hintText": "",
              "cardTitle": "Applicant's Gender",
              "cardSubtitle": "Select Gender for verification",
              "summaryScreenLabel": "Gender",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "EMPLOYMENT_TYPE": {
              "hintText": "",
              "cardTitle": "Employment Type",
              "cardSubtitle": "Select your employment type",
              "summaryScreenLabel": "Employment Type",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "INCOME_CONSENT": {
              "hintText": "",
              "cardTitle": "Applicant's Annual Family Income",
              "cardSubtitle": "Enter Applicant's Annual Family Income",
              "summaryScreenLabel": "Family Income",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "COMPANY_NAME": {
              "hintText": "Company Name",
              "cardTitle": "Applicant's Company Name",
              "cardSubtitle": "Enter Applicant's Company Name",
              "summaryScreenLabel": "Company Name",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "EDUCATION_QUALIFICATION": {
              "hintText": "Education qualification",
              "cardTitle": "Education Qualification",
              "cardSubtitle": "Enter education details",
              "summaryScreenLabel": "Education Qualification",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "BORROWER_RELATION": {
              "hintText": "Relation with Applicant",
              "cardTitle": "Relation with Applicant",
              "cardSubtitle": "Select your relationship with the applicant",
              "summaryScreenLabel": "Relation with Applicant",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            },
            "MARITAL_STATUS": {
              "hintText": "",
              "cardTitle": "Applicant's Marital Status",
              "cardSubtitle": "Select your marital status",
              "summaryScreenLabel": "Marital Status",
              "cardSubtitleVisibility": true,
              "cardVisibility": true
            }
          }
        }
      },
      "controls": {
        "skipOnboardingScreen": false,
        "callEulerTxn": false,
        "isPayInXFlow": false,
        "v3APIEnabled": true,
        "redirectToMerchantFromHypercredit": false,
        "onboardingScreenConsentEnabled": true,
        "hideMobileConsentForPP": true,
        "isVerifyAddressFlow": false,
        "enableProfileEditCheck": true
      }
    },
    "defaultLenderDetails": {
      "uiConfig": {
        "showTenureRemark": false
      },
      "dataConfig": {
        "tenureLabel": "Tenure*",
        "remark": "*Maximum EMI tenures depends on course tenure"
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
          "dataConfig.subTitle": "Eligible lenders and their tentative offers summary (subjected to change) based on lender's criteria. Maximum EMI tenure will depend on course tenure"
        }
      ]
    },
    "authFlow": {
      "skipOnboardingScreen": {
        "#ref": [
          "masterConfig.controls.skipOnboardingScreen"
        ]
      },
      "callEulerTxn": {
        "#ref": [
          "masterConfig.controls.callEulerTxn"
        ]
      },
      "v3APIEnabled": {
        "#ref": [
          "masterConfig.controls.v3APIEnabled"
        ]
      },
      "redirectToMerchantFromHypercredit": {
        "#ref": [
          "masterConfig.controls.redirectToMerchantFromHypercredit"
        ]
      },
      "onboardingScreenConsentEnabled": {
        "#ref": [
          "masterConfig.controls.onboardingScreenConsentEnabled"
        ]
      },
      "hideMobileConsentForPP": {
        "#ref": [
          "masterConfig.controls.hideMobileConsentForPP"
        ]
      }
    },
    "informationScreenConfig": {
      "showCalenderIcon": true
    }
  }
};
      return JSON.stringify(configuration);
      }