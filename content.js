window.SLIDES = [
  {
    "number": 1,
    "title": "Deep Learning-Based Invoice Payment Delay Predictor",
    "subtitle": "Data Intelligence Platform | Design, working prototype and hardware deployment concept",
    "body": [
      "Project demonstration • Invoice receivables analytics\nIncludes runnable local dashboard and simulated device output",
      "1"
    ],
    "media": []
  },
  {
    "number": 2,
    "title": "Introduction",
    "subtitle": "Predict days past the invoice due date to support receivables planning",
    "body": [
      "Problem",
      "Late payments make cash-flow planning difficult. Manual review can miss emerging delays.",
      "Inputs",
      "Invoice amount, payment terms, historical delay, prior overdue count and monthly frequency.",
      "Output",
      "Estimated nonnegative delay in days and a low, medium or high review category.",
      "Scope",
      "Educational decision support. Staff review predictions before contacting customers."
    ],
    "media": [
      {
        "type": "image",
        "src": "assets/image4.jpeg"
      }
    ]
  },
  {
    "number": 3,
    "title": "Consulting services invoice",
    "subtitle": "HBR-2081  /  Harbor Consulting Group",
    "body": [
      "Customer",
      "Summit Trading Ltd.",
      "Due date",
      "05 July 2026 · Net 30",
      "Amount",
      "35,000 currency units",
      "Prediction use",
      "Extract amount and terms, then combine with customer payment history."
    ],
    "media": [
      {
        "type": "image",
        "src": "assets/image5.jpeg"
      }
    ]
  },
  {
    "number": 4,
    "title": "Office supplies invoice",
    "subtitle": "CDR-3075  /  Cedar Supply",
    "body": [
      "Customer",
      "Metro Offices Ltd.",
      "Due date",
      "10 July 2026 · Net 30",
      "Amount",
      "35,000 currency units",
      "Prediction use",
      "Check the due date and past overdue count before forecasting delay."
    ],
    "media": [
      {
        "type": "image",
        "src": "assets/image6.jpeg"
      }
    ]
  },
  {
    "number": 5,
    "title": "B2B payment delay benchmarks",
    "subtitle": "Overdue invoices by region and benchmark · Supplied graph",
    "body": [
      "INDIA\n63% overdue",
      "GLOBAL AVERAGE\n51% overdue",
      "India is 12 percentage points above the global figure shown."
    ],
    "media": [
      {
        "type": "image",
        "src": "assets/image7.png"
      }
    ]
  },
  {
    "number": 6,
    "title": "3D hardware scanner demonstration",
    "subtitle": "3D demonstration · 7.5 seconds",
    "body": [
      "01  Assemble\nTray, stand, camera, processor and display.",
      "02  Scan\nInvoice slides into the tray and the beam sweeps across.",
      "03  Alert\nDisplay shows a simulated high-risk result and the red LED turns on."
    ],
    "media": [
      {
        "type": "video",
        "src": "assets/Hardware_Demo.mp4"
      },
      {
        "type": "image",
        "src": "assets/Hardware_Poster.png"
      }
    ]
  },
  {
    "number": 7,
    "title": "Hardware solution architecture",
    "subtitle": "Detailed solution · 1 of 2",
    "body": [
      "Capture",
      "A camera above the tray captures the invoice. In a physical build, OCR extracts invoice number, amount and due date for review.",
      "Process",
      "An edge computer validates fields and combines them with historical payment data. The model estimates delay in days.",
      "Display",
      "The screen shows the estimate and review category. A GPIO-connected LED can indicate the selected risk level.",
      "Review",
      "A finance operator checks the invoice and prediction before sending a reminder or taking action.",
      "The Blender scene simulates the hardware. Camera capture and OCR require separate integration."
    ],
    "media": []
  },
  {
    "number": 8,
    "title": "From prediction to payment action",
    "subtitle": "Detailed solution · 2 of 2",
    "body": [
      "Low risk",
      "Keep the invoice on the normal schedule and send the standard due-date reminder.",
      "Medium risk",
      "Review missing information and send a friendly reminder with a payment link.",
      "High risk",
      "Prioritise human review. Contact the customer, resolve disputes and agree a payment plan where appropriate.",
      "Measure",
      "Track actual payment date, prediction error and follow-up outcomes. Update the model after reviewing new data.",
      "Example risk bands in the prototype: low <7 days, medium 7–<15, high ≥15."
    ],
    "media": []
  },
  {
    "number": 9,
    "title": "How to fix invoice payment delays",
    "subtitle": "Prevention strategies · 1 of 2",
    "body": [
      "01  Digital invoicing",
      "Automate billing and reminders using tools such as Zoho Books, TallyPrime or SAP. Send reminders 7 days before the due date, on the due date and every 3 days overdue. Include payment links or clear UPI, NEFT or RTGS instructions.",
      "02  Payment terms",
      "Offer a 1–2% discount for payment within 10 days on Net 30 terms. Agree any late fee in the contract and check local rules. An illustrative rate is 1.5–2% per month.",
      "03  Credit & milestones",
      "Review a new client’s GST filing history and commercial credit score before granting a large credit line. Split project billing into milestones, for example 30% upfront, 40% mid-delivery and 30% on completion."
    ],
    "media": []
  },
  {
    "number": 10,
    "title": "India finance options and prediction",
    "subtitle": "Prevention strategies · 2 of 2",
    "body": [
      "04  MSME options",
      "Eligible micro and small suppliers can seek delayed-payment redress through MSME Samadhaan / ODR. Under MSMED Act §15, written terms cannot exceed 45 days from acceptance or deemed acceptance. Without written terms, the limit is 15 days. TReDS can finance accepted receivables at a discount, subject to bids and eligibility.",
      "05  Predictive analytics",
      "Train a model on historical invoice and payment records. Flag invoices likely to be late, review the reasons and prioritise reminders or a conversation with the customer. Monitor prediction error and retain human review.",
      ")"
    ],
    "media": []
  },
  {
    "number": 11,
    "title": "Model training and evaluation",
    "subtitle": "Deterministic training runs locally when the dashboard opens",
    "body": [
      "Dataset",
      "360 synthetic invoices generated with a fixed seed. First 288 train the model; remaining 72 are held out.",
      "Training",
      "5–12–8–1 feed-forward network. Backpropagation with stochastic gradient descent, 220 epochs.",
      "Metrics",
      "MAE is mean absolute error. RMSE penalises larger errors. Both are measured in days.",
      "Limits",
      "Target is capped by the model output range. Test data is synthetic and cannot establish real-world accuracy."
    ],
    "media": []
  },
  {
    "number": 12,
    "title": "Hardware demonstration design",
    "subtitle": "Physical deployment requires a Raspberry Pi and connected indicators",
    "body": [
      "Equipment",
      "Raspberry Pi with power supply, display or monitor, keyboard and network access.",
      "Local host",
      "Run the included Python HTTP server on the Pi. Open the dashboard in its browser.",
      "Indicator",
      "Use server.py --gpio with gpiozero and three resistor-protected LEDs on BCM 17, 27 and 22.",
      "Verification",
      "Confirm the screen loads, predictions update and the simulated LED follows the risk category."
    ],
    "media": [
      {
        "type": "image",
        "src": "assets/image9.png"
      }
    ]
  },
  {
    "number": 13,
    "title": "Operating the prototype",
    "subtitle": "Practical demonstration workflow",
    "body": [
      "1  Prepare",
      "Open the local dashboard and enter invoice amount, payment terms and customer payment history.",
      "2  Predict",
      "Start the prediction. The model estimates days after the due date and assigns a review category.",
      "3  Review",
      "Check the result and the supporting invoice details. A high-risk result can trigger a red indicator in the hardware concept.",
      "4  Act",
      "Choose a reminder or follow-up and record the actual payment date for future evaluation.",
      "The dashboard uses synthetic data. Physical camera and display integration require separate setup."
    ],
    "media": []
  },
  {
    "number": 14,
    "title": "Testing and results",
    "subtitle": "Measured on the included deterministic synthetic test split",
    "body": [
      "Held-out set",
      "72 invoices. The training code never uses these rows to update weights.",
      "MAE",
      "3.70 days, calculated from rounded predictions on the held-out set.",
      "RMSE",
      "4.46 days, calculated from squared prediction errors on the held-out set.",
      "Functional checks",
      "Try low and high inputs, invalid values, sample selection and the animated pipeline."
    ],
    "media": []
  },
  {
    "number": 15,
    "title": "Example prediction result",
    "subtitle": "Illustrative output from the local prototype",
    "body": [
      "Invoice",
      "Amount 45,000 · Net 30 · Historical delay 18 days · 6 prior overdue invoices · Monthly frequency 8",
      "21.4 days",
      "Estimated delay after the due date for this sample input.",
      "HIGH RISK",
      "The prototype flags delays of 15 days or more for review. Check the invoice and contact the customer if appropriate.",
      "Next step",
      "Record the actual payment date and compare it with the estimate.",
      "Synthetic example · Model estimates require human review."
    ],
    "media": []
  },
  {
    "number": 16,
    "title": "Thank You",
    "subtitle": "Questions & Discussion",
    "body": [],
    "media": []
  }
];
