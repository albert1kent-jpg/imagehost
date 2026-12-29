window.hypercredit_configuration_version='1.22.1';
if (window.JOS && typeof window.JOS.registerVersion == 'function') {
	 window.JOS.registerVersion(window.JOS.self)('config')(window.hypercredit_configuration_version)(); 
}
    let fontName = "Inter";
    let fonts = [
  {
    "name": "Inter",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Inter/Inter-Regular.ttf",
    "weight": 400
  },
  {
    "name": "Inter",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Inter/Inter-SemiBold.ttf",
    "weight": 500
  },
  {
    "name": "Inter",
    "url": "https://assets.juspay.in/hyper/assets/in.juspay.merchants/fonts/common/Inter/Inter-Bold.ttf",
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
    "*.AuthFlow": "authFlow"
  },
  "mainConfig": {
    "globalConfig": {
      "primaryColor": {
        "#ref": [
          "masterConfig.themes.Colors.primaryColor"
        ]
      },
		illustration: {
    primaryColor: { "#ref": ["masterConfig.themes.Colors.primaryColor"] },
  },
      "secondaryColor": {
        "#ref": [
          "masterConfig.themes.Colors.secondaryColor"
        ]
      },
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
      "fontFamily": {
        "#ref": [
          "masterConfig.themes.TypoGraphy.fontFamily"
        ]
      },
      "productName": {
        "#ref": [
          "masterConfig.components.strings.productName"
        ]
      },
      "lenders": {
        "#ref": [
          "masterConfig.components.strings.onboardingScreenLenderImages"
        ]
      },
		"skipConsentLenderList": [
        "TVS"
      ],
      "otpVersion": {
        "#js-expr": [
          "rc('masterConfig.components.otp.type')"
        ]
      },
      "steps": {
        "#js-expr": [
          "rc('masterConfig.components.steps')"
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
              "FATHER_NAME"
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
      "enableProfileEditCheck": {
        "#js-expr": [
          "rc('masterConfig.featureControl.enableProfileEditCheck')"
        ]
      },
      "isVerifyAddressFlow": {
        "#js-expr": [
          "rc('masterConfig.featureControl.enableVerifyAddressFlow')"
        ]
      },
      "enablePanMatchApiCheck": {
        "#js-expr": [
          "rc('masterConfig.featureControl.enablePanMatchApiCheck')"
        ]
      },
      "enableBureauFlow": {
        "#js-expr": [
          "rc('masterConfig.featureControl.enableBureauFlow')"
        ]
      },
      
      "isLastNameMandatory": true
    },
    "masterConfig": {
      "themes": {
        "Colors": {
          "primaryColor": "#0E8943",
          "secondaryColor": "#F5F5F5",
          "buttonDisableColor": "#0E8943"
        },
        "TypoGraphy": {
          "fontBaseSize": 16,
          "fontFamily": "Inter"
        }
      },
      "components": {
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
            "FATHER_NAME": true,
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
        "strings": {
          "productName": [
            "Health Care"
          ],
          "onboardingScreenLenderImages": [
            [
              "TVS Credit"
            ]
          ]
        },
        "otp": {
          "type": "BOXED"
        }
      },
      "featureControl": {
        "enableBureauFlow": false,
        "enableProfileEditCheck": true,
        "enableVerifyAddressFlow": false,
        "enablePanMatchApiCheck": true
      }
    },
    "authFlow": {
      "skipOnboardingScreen": false,
      "v3APIEnabled": true
    },
    "defaultLenderfeatureConfig": {
      "TVS": {
        "showProcFeeInUpfront": false,
        "procFeeInEmiText": "*Processing fee will be charged along with the first EMI"
      }
    },
    "defaultErrorModelV2": {
      "uiConfig": {
        "showCreateTicketButton": false
      }
    },
    "informationScreenConfig": {
      "isLastNameMandatory": true,
      "showCalenderIcon": true
    },
    "applicationCompleteScreenConfig": {
      "screenUIConfig": {
        "showDownpaymentPending": true
      },
      "screenDataConfig": {
        "messageTitle": {
          "success": "Loan Successful!"
        }
      }
    }
  }
};
      return JSON.stringify(configuration);
      }
