import React, { useState } from "react";
import "./Register.css";

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    // Personal Information
    fullName: "",
    dateOfBirth: "",
    nationality: "",
    countryOfResidence: "",
    email: "",
    phone: "",

    // Address
    addressLine1: "",
    addressLine2: "",
    city: "",
    postalCode: "",
    country: "",

    // Residency Status
    residencyStatus: "",

    // Identification
    idType: "", // passport, national_id, drivers_license
    idNumber: "",
    idIssuingCountry: "",
    idIssueDate: "",
    idExpiryDate: "",

    // Transfer / Payment Context
    purposeOfTransfers: "",
    expectedMonthlyVolume: "", // e.g., <5k, 5-20k, 20-50k, >50k USD equivalent
    sourceOfFunds: "", // salary, business, savings, family, other
    destinationCountries: "", // comma-separated or multi-select in real app

    // Supporting Documents Readiness
    hasSupportingDocs: false,
    docTypes: {
      proofOfAddress: false,
      bankStatement: false,
      incomeProof: false,
      contractOrInvoice: false,
      other: false,
    },

    // Declarations
    notPEP: false,
    dataAccuracy: false,
    termsAccepted: false,
    simulationConsent: false,
  });

  const handleChange = (e) => {
  const { name, value, type } = e.target;
  const checked = e.target.checked;

  if (name.startsWith("docTypes.")) {
    const key = name.split(".")[1];
    setForm(prev => ({
      ...prev,
      docTypes: {
        ...prev.docTypes,
        [key]: checked,
      },
    }));
  } else {
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }
};

  const next = () => setStep((prev) => Math.min(prev + 1, 7));
  const back = () => setStep((prev) => Math.max(prev - 1, 1));

  const submit = () => {
    console.log("Registration payload:", form);
    alert("Registration submitted successfully (MVP simulation – no real processing)");
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Register for International Payments</h1>
        <p className="progress">Step {step} of 6</p>
      </header>

      <div className="card">
        {/* Step 1: Personal Information */}
        {step === 1 && (
          <>
            <h2>Personal Details</h2>
            <input
              name="fullName"
              placeholder="Full legal name (as on ID)"
              value={form.fullName}
              onChange={handleChange}
              required
            />
            <input
              type="date"
              name="dateOfBirth"
              value={form.dateOfBirth}
              onChange={handleChange}
              required
            />
            <input
              name="nationality"
              placeholder="Nationality"
              value={form.nationality}
              onChange={handleChange}
              required
            />
            <input
              name="countryOfResidence"
              placeholder="Country of tax residence"
              value={form.countryOfResidence}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              name="phone"
              placeholder="Phone number (+country code)"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </>
        )}

        {/* Step 2: Address */}
        {step === 2 && (
          <>
            <h2>Residential Address</h2>
            <input
              name="addressLine1"
              placeholder="Address line 1"
              value={form.addressLine1}
              onChange={handleChange}
              required
            />
            <input
              name="addressLine2"
              placeholder="Address line 2 (optional)"
              value={form.addressLine2}
              onChange={handleChange}
            />
            <input
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              required
            />
            <input
              name="postalCode"
              placeholder="Postal / ZIP code"
              value={form.postalCode}
              onChange={handleChange}
              required
            />
            <input
              name="country"
              placeholder="Country"
              value={form.country}
              onChange={handleChange}
              required
            />
            <select
              name="residencyStatus"
              value={form.residencyStatus}
              onChange={handleChange}
              required
            >
              <option value="">Residency status</option>
              <option value="citizen">Citizen</option>
              <option value="permanent_resident">Permanent resident</option>
              <option value="work_visa">Work visa</option>
              <option value="student_visa">Student visa</option>
              <option value="temporary">Temporary resident</option>
              <option value="other">Other</option>
            </select>
          </>
        )}

        {/* Step 3: Identification Document */}
        {step === 3 && (
          <>
            <h2>Identity Document</h2>
            <select name="idType" value={form.idType} onChange={handleChange} required>
              <option value="">Select ID type</option>
              <option value="passport">Passport</option>
              <option value="national_id">National ID card</option>
              <option value="drivers_license">Driver’s license</option>
            </select>
            <input
              name="idNumber"
              placeholder="ID / Passport number"
              value={form.idNumber}
              onChange={handleChange}
              required
            />
            <input
              name="idIssuingCountry"
              placeholder="Issuing country"
              value={form.idIssuingCountry}
              onChange={handleChange}
              required
            />
            <input
              type="date"
              name="idIssueDate"
              placeholder="Issue date"
              value={form.idIssueDate}
              onChange={handleChange}
            />
            <input
              type="date"
              name="idExpiryDate"
              placeholder="Expiry date"
              value={form.idExpiryDate}
              onChange={handleChange}
              required
            />
          </>
        )}

        {/* Step 4: Payment Purpose & Volume */}
        {step === 4 && (
          <>
            <h2>Payment Profile</h2>
            <select
              name="purposeOfTransfers"
              value={form.purposeOfTransfers}
              onChange={handleChange}
              required
            >
              <option value="">Primary purpose of transfers</option>
              <option value="education">Education / Tuition fees</option>
              <option value="salary">Salary / Freelance income</option>
              <option value="family_support">Family support</option>
              <option value="business">Business payments</option>
              <option value="investment">Investment</option>
              <option value="personal">Personal expenses</option>
              <option value="other">Other</option>
            </select>
            <select
              name="expectedMonthlyVolume"
              value={form.expectedMonthlyVolume}
              onChange={handleChange}
              required
            >
              <option value="">Expected monthly volume (USD equiv.)</option>
              <option value="under_5k">Under $5,000</option>
              <option value="5k_20k">$5,000 – $20,000</option>
              <option value="20k_50k">$20,000 – $50,000</option>
              <option value="over_50k">Over $50,000</option>
            </select>
            <select name="sourceOfFunds" value={form.sourceOfFunds} onChange={handleChange} required>
              <option value="">Primary source of funds</option>
              <option value="salary">Salary / Employment</option>
              <option value="business">Business income</option>
              <option value="savings">Savings</option>
              <option value="family">Family / Gifts</option>
              <option value="investment">Investments</option>
              <option value="other">Other</option>
            </select>
            <input
              name="destinationCountries"
              placeholder="Main destination countries (comma-separated)"
              value={form.destinationCountries}
              onChange={handleChange}
            />
          </>
        )}

        {/* Step 5: Supporting Documents */}
        {step === 5 && (
          <>
            <h2>Supporting Documents</h2>
            <label className="checkbox">
              <input
                type="checkbox"
                name="hasSupportingDocs"
                checked={form.hasSupportingDocs}
                onChange={handleChange}
              />
              I have or can obtain supporting documents
            </label>

            {form.hasSupportingDocs && (
              <div className="doc-grid">
                <label>
                  <input
                    type="checkbox"
                    name="docTypes.proofOfAddress"
                    checked={form.docTypes.proofOfAddress}
                    onChange={handleChange}
                  />
                  Proof of address (utility bill, bank statement)
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="docTypes.bankStatement"
                    checked={form.docTypes.bankStatement}
                    onChange={handleChange}
                  />
                  Recent bank statement
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="docTypes.incomeProof"
                    checked={form.docTypes.incomeProof}
                    onChange={handleChange}
                  />
                  Proof of income (payslip, tax return)
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="docTypes.contractOrInvoice"
                    checked={form.docTypes.contractOrInvoice}
                    onChange={handleChange}
                  />
                  Contract / Invoice (if applicable)
                </label>
              </div>
            )}

            <label className="checkbox">
              <input
                type="checkbox"
                name="notPEP"
                checked={form.notPEP}
                onChange={handleChange}
                required
              />
              I am not a Politically Exposed Person (PEP) or close associate
            </label>
          </>
        )}

        {/* Step 6: Declarations */}
        {step === 6 && (
          <>
            <h2>Final Declarations</h2>
            <label className="checkbox">
              <input
                type="checkbox"
                name="dataAccuracy"
                checked={form.dataAccuracy}
                onChange={handleChange}
                required
              />
              All information provided is true and accurate
            </label>
            <label className="checkbox">
              <input
                type="checkbox"
                name="termsAccepted"
                checked={form.termsAccepted}
                onChange={handleChange}
                required
              />
              I accept the Terms of Service and Privacy Policy
            </label>
          </>
        )}

        {/* Navigation */}
        <div className="actions">
          {step > 1 && (
            <button type="button" onClick={back} className="secondary">
              Back
            </button>
          )}
          {step < 6 && (
            <button type="button" onClick={next} className="primary">
              Continue
            </button>
          )}
          {step === 6 && (
            <button type="button" onClick={submit} className="primary">
              Complete Registration
            </button>
          )}
        </div>
      </div>

      <footer>
        <p>
          This platform orchestrates international payments through regulated partners. No funds are held or moved during registration. This MVP simulates onboarding only.
        </p>
      </footer>
    </div>
  );
}