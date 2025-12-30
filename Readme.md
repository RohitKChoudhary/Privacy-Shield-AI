
# 🔐 Privacy Shield AI — Privacy Policy Risk Analyzer

AI-powered system for detecting **dark patterns, risky clauses, and user-unfriendly practices** in privacy policies and terms & conditions using a **fine-tuned DistilBERT model**.

---

## 🎯 Live Demo

**Try it here:** *(Hugging Face Space link — add after deployment)*
Paste a privacy policy and instantly receive an AI-generated risk report.

---

## 📊 Performance

* **Model:** DistilBERT (fine-tuned)
* **Task:** Sentence-level risk classification
* **Classes:** 5 clause categories
* **Inference Time:** < 2 seconds (CPU)
* **Deployment:** FastAPI + Static Frontend
* **Confidence Scores:** Softmax-based probability estimates

---

## 🚀 Features

* 🧠 AI-powered detection of risky clauses
* 🚨 Identifies dark patterns such as:

  * Data sharing with third parties
  * Hidden costs & auto-renewals
  * Difficult account deletion
  * Vague liability disclaimers
* 📊 Confidence score for each prediction
* 🧾 Severity levels (High / Medium / Safe)
* ✨ Modern glassmorphism UI (Lovable-style UX)
* ⚡ Fast, real-time analysis
* 🔒 Privacy-first (no data stored or logged)

---

## 🛠️ Tech Stack

* **Deep Learning:** PyTorch, Hugging Face Transformers
* **Model:** DistilBERT (fine-tuned for legal text)
* **Backend:** FastAPI
* **Frontend:** HTML, CSS, Vanilla JavaScript
* **Deployment:** Hugging Face Spaces (API + UI)
* **Language:** Python 3.10

---

## 📁 Project Structure

```
privacy-policy-risk-analyzer/
│
├── backend/
│   ├── app.py                     # FastAPI inference server
│   ├── requirements.txt           # Backend dependencies
│   └── privacy-detector-model/    # Fine-tuned DistilBERT model (HF)
│
├── frontend/
│   ├── index.html                 # Web UI
│   ├── style.css                  # Glassmorphism styling
│   └── script.js                  # Frontend logic
│
├── .gitignore
└── README.md
```

---

## 🔧 Installation & Usage

### Local Setup

**1️⃣ Clone the repository**

```bash
git clone https://github.com/<your-username>/privacy-policy-risk-analyzer.git
cd privacy-policy-risk-analyzer
```

**2️⃣ Install backend dependencies**

```bash
cd backend
pip install -r requirements.txt
```

**3️⃣ Run the backend**

```bash
uvicorn app:app --reload
```

Backend will run at:

```
http://localhost:8000
```

---

**4️⃣ Run the frontend**

```bash
cd ../frontend
python -m http.server 8080
```

Open in browser:

```
http://localhost:8080
```

---

## 🧪 Example Input

```
We may share your personal information with third-party partners.
Subscriptions automatically renew unless cancelled 14 days before renewal.
We are not liable for indirect damages.
Account deletion requests may take up to 90 days.
```

---

## 🧠 Model Details

### Label Classes

| ID | Category        | Severity |
| -- | --------------- | -------- |
| 0  | Data Sharing    | High     |
| 1  | No Deletion     | High     |
| 2  | Vague Liability | Medium   |
| 3  | Hidden Costs    | High     |
| 4  | Safe Clause     | Safe     |

---

## 🏗️ Model Architecture

```
Input Text
   ↓
DistilBERT Encoder
   ↓
[CLS] Token Representation
   ↓
Dropout
   ↓
Linear Classification Head (5 classes)
   ↓
Softmax (probabilities)
```

---

## 📐 Preprocessing Pipeline

1. Sentence-level segmentation
2. Tokenization using DistilBERT tokenizer
3. Truncation / padding (max length = 256)
4. PyTorch tensor conversion
5. Softmax for confidence estimation

---

## 🎯 Confidence Handling

Predictions include a confidence score derived from softmax probabilities.

| Confidence | Behavior                  |
| ---------- | ------------------------- |
| ≥ 80%      | High-confidence detection |
| 50–79%     | Medium confidence         |
| < 50%      | Flagged as uncertain      |

This helps prevent blind trust in low-confidence predictions.

---

## 🔬 Technical Decisions

### Why Not LLMs (GPT) for Core Detection?

* Deterministic outputs required
* Lower latency
* Cost-free inference
* Easier evaluation & debugging
* Better control over failure modes

LLMs can be layered **on top** later for explanation, but not as the primary classifier.

---

### Model Packaging Strategy

* **GitHub:** Code only
* **Hugging Face:** Model weights
* Avoids large binary files in repo
* Industry-standard ML deployment practice

---

## 💡 What I Learned

**Technical Skills:**

* Fine-tuning transformer models for legal NLP
* Sentence-level text classification
* Model confidence calibration
* FastAPI production inference
* Frontend–backend integration
* UX design for AI products

**Tools & Frameworks:**

* Hugging Face Transformers
* PyTorch model loading & inference
* FastAPI deployment
* Glassmorphism UI design
* Hugging Face Spaces

---

## 📊 Training Details

* **Dataset:** Synthetic + curated privacy policy clauses
* **Training Objective:** Multi-class classification
* **Loss:** Cross-entropy
* **Optimizer:** AdamW
* **Training Strategy:** Fine-tuning last transformer layers
* **Evaluation:** Validation accuracy & qualitative review

---

## 🤝 Contributing

Contributions are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes (`git commit -m 'Add improvement'`)
4. Push to branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## ⚠️ Disclaimer

This tool is for **educational purposes only** and does **not constitute legal advice**.
Always consult a qualified legal professional.

---

## 📧 Contact

**Rohit Kumar**

* GitHub: [https://github.com/RohitKChoudhary](https://github.com/RohitKChoudhary)
* LinkedIn: [https://www.linkedin.com/in/rohit-kumar-49a1a9331](https://www.linkedin.com/in/rohit-kumar-49a1a9331)
* Hugging Face: [https://huggingface.co/spaces/RohitKchoudhary/Privacy-Shield-AI](https://huggingface.co/spaces/RohitKchoudhary/Privacy-Shield-AI)

---

⭐ **Star this repository if you found it useful!**

**Last Updated:** December 2025

---

