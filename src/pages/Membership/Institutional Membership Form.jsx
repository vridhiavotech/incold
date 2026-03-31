import React, { useState } from "react";
import pageBgImage from "../../assets/images/page-bg-1.png";
import "./Membership.css";
import Swal from "sweetalert2";

const InstitutionalMembershipForm = () => {
  const [errors, setErrors] = useState({});
  const [memberType, setMemberType] = useState("new");

  // Email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Phone validation (10 digits)
  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
  };

  // PIN code validation (6 digits)
  const validatePinCode = (pin) => {
    const pinRegex = /^[0-9]{6}$/;
    return pinRegex.test(pin);
  };

  // GST validation (15 characters)
  const validateGST = (gst) => {
    if (!gst) return true; // Optional field
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return gstRegex.test(gst);
  };

  // URL validation
  const validateURL = (url) => {
    if (!url) return true; // Optional field
    try {
      new URL(url.startsWith('http') ? url : 'https://' + url);
      return true;
    } catch {
      return false;
    }
  };

  // Name validation (only letters and spaces)
  const validateName = (name) => {
    const nameRegex = /^[a-zA-Z\s.]+$/;
    return nameRegex.test(name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const newErrors = {};

    // Required field validations
    if (!form.name.value.trim()) {
      newErrors.name = "Organization name is required";
    } else if (form.name.value.trim().length < 3) {
      newErrors.name = "Organization name must be at least 3 characters long";
    }

    if (!form.address.value.trim()) {
      newErrors.address = "Address is required";
    } else if (form.address.value.trim().length < 10) {
      newErrors.address = "Address must be at least 10 characters long";
    }

    if (!form.city.value.trim()) {
      newErrors.city = "City is required";
    } else if (!validateName(form.city.value.trim())) {
      newErrors.city = "City should contain only letters";
    }

    if (!form.email.value.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(form.email.value.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.status.value) {
      newErrors.status = "Please select status";
    }

    // Optional field validations
    if (form.pin.value.trim() && !validatePinCode(form.pin.value.trim())) {
      newErrors.pin = "PIN code must be 6 digits";
    }

    if (form.tel.value.trim() && !validatePhone(form.tel.value.trim())) {
      newErrors.tel = "Phone number must be 10 digits";
    }

    if (form.web.value.trim() && !validateURL(form.web.value.trim())) {
      newErrors.web = "Please enter a valid URL";
    }

    if (form.gst.value.trim() && !validateGST(form.gst.value.trim())) {
      newErrors.gst = "Please enter a valid GST number (15 characters)";
    }

    // Membership number validation for renewal
    if (memberType === "renewal" && !form.membershipNo.value.trim()) {
      newErrors.membershipNo = "Membership number is required for renewal";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // Show error alert with all validation errors
      Swal.fire({
        icon: "error",
        title: "Validation Errors",
        html: "<div style='text-align: left;'>" + 
              Object.values(newErrors).map(err => `• ${err}`).join("<br/>") +
              "</div>",
        confirmButtonColor: "#d33",
        confirmButtonText: "OK",
        width: '500px'
      });
      
      // Scroll to first error
      const firstErrorField = Object.keys(newErrors)[0];
      const errorElement = document.getElementsByName(firstErrorField)[0];
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorElement.focus();
      }
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/membership", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          membership_type: "institutional",
          member_category: memberType,
          membership_no: form.membershipNo.value,
          name: form.name.value.trim(),
          designation: form.designation.value.trim(),
          organization: form.name.value.trim(), // Using organization name as organization
          address: form.address.value.trim(),
          city: form.city.value.trim(),
          state: form.state.value.trim(),
          pin: form.pin.value.trim(),
          telephone: form.tel.value.trim(),
          email: form.email.value.trim().toLowerCase(),
          fax: form.fax.value.trim(),
          web: form.web.value.trim(),
          status: form.status.value,
          other: form.other.value.trim(),
          representative1: form.rep1.value.trim(),
          representative2: form.rep2.value.trim(),
          experience: form.experience.value.trim(),
          gst: form.gst.value.trim().toUpperCase()
        })
      });

      const data = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Form Submitted Successfully!",
          confirmButtonColor: "#28a745",
          confirmButtonText: "OK"
        }).then(() => {
          form.reset();
          setMemberType("new");
          setErrors({});
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: data.message || "Please try again",
          confirmButtonColor: "#d33",
          confirmButtonText: "OK"
        });
      }

    } catch (error) {
      console.error("Submission Error:", error);
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Unable to connect to server. Please try again later.",
        confirmButtonColor: "#d33",
        confirmButtonText: "OK"
      });
    }
  };

  const Field = ({ label, required, error, children }) => (
    <div style={{ marginBottom: "20px" }}>
      <label className="membership-label">
        {label} {required && <span className="membership-star">*</span>}
      </label>
      {children}
      {error && <div className="membership-error">{error}</div>}
    </div>
  );

  return (
    <div className="membership-page-wrapper">
      <div className="membership-container">
        <div 
          className="membership-hero-section"
          style={{ backgroundImage: `url(${pageBgImage})` }}
        >
          <div className="membership-hero-overlay" />
          <div className="membership-hero-content">
            <h1 className="membership-hero-title">Institutional Membership Form</h1>
          </div>
        </div>

        <div className="membership-form-section">
          <form className="membership-form-card" onSubmit={handleSubmit} noValidate>
            <div className="membership-fee-box">
              <h2 className="membership-section-title">INSTITUTIONAL MEMBERSHIP FEE</h2>
              <p className="membership-fee-text">
                Annual Membership Fee: <strong>Rs. 20,000/-</strong><br />
                Life Membership Fee (10 years): <strong>Rs. 1,80,000/-</strong><br />
                (18% GST shall be payable extra)
              </p>
              <p className="membership-fee-note">
                Please fill in the column of the relevant Member Category
              </p>
            </div>

            <div className="membership-radio-row">
              <label className="membership-radio-label">
                <input 
                  type="radio" 
                  name="memberType" 
                  value="new" 
                  checked={memberType === "new"}
                  onChange={(e) => setMemberType(e.target.value)}
                /> 
                <span className="membership-radio-text">New Membership</span>
              </label>

              <label className="membership-radio-label">
                <input 
                  type="radio" 
                  name="memberType" 
                  value="renewal" 
                  checked={memberType === "renewal"}
                  onChange={(e) => setMemberType(e.target.value)}
                /> 
                <span className="membership-radio-text">Membership Renewal</span>
              </label>
            </div>

            <Field label="Membership No" required={memberType === "renewal"} error={errors.membershipNo}>
              <input 
                name="membershipNo" 
                placeholder="Only for Membership Renewal" 
                className="membership-input"
                disabled={memberType === "new"}
              />
            </Field>

            <Field label="Name of Organization" required error={errors.name}>
              <input 
                name="name" 
                placeholder="Enter organization name" 
                className="membership-input"
                maxLength="200"
              />
            </Field>

            <div className="membership-grid-2">
              <Field label="Designation">
                <input 
                  name="designation" 
                  placeholder="Enter designation" 
                  className="membership-input"
                  maxLength="100"
                />
              </Field>
            </div>

            <Field label="Mailing Address" required error={errors.address}>
              <textarea 
                name="address" 
                placeholder="Enter mailing address" 
                className="membership-textarea"
                maxLength="500"
              />
            </Field>

            <div className="membership-grid-3">
              <Field label="City" required error={errors.city}>
                <input 
                  name="city" 
                  placeholder="Enter city" 
                  className="membership-input"
                  maxLength="50"
                />
              </Field>
              <Field label="State">
                <input 
                  name="state" 
                  placeholder="Enter state" 
                  className="membership-input"
                  maxLength="50"
                />
              </Field>
              <Field label="Pin Code" error={errors.pin}>
                <input 
                  name="pin" 
                  placeholder="Enter 6-digit pin code" 
                  className="membership-input"
                  maxLength="6"
                  pattern="[0-9]{6}"
                />
              </Field>
            </div>

            <div className="membership-grid-4">
              <Field label="Telephone" error={errors.tel}>
                <input 
                  name="tel" 
                  placeholder="Enter 10-digit phone number" 
                  className="membership-input"
                  maxLength="10"
                  pattern="[0-9]{10}"
                />
              </Field>
              <Field label="Email Address" required error={errors.email}>
                <input 
                  name="email" 
                  type="email" 
                  placeholder="Enter email" 
                  className="membership-input"
                  maxLength="100"
                />
              </Field>
              <Field label="Fax">
                <input 
                  name="fax" 
                  placeholder="Enter fax number" 
                  className="membership-input"
                  maxLength="20"
                />
              </Field>
              <Field label="Web" error={errors.web}>
                <input 
                  name="web" 
                  placeholder="Enter website URL" 
                  className="membership-input"
                  maxLength="200"
                />
              </Field>
            </div>

            <Field label="Status ( ) Academic" required error={errors.status}>
              <select name="status" className="membership-input">
                <option value="">Select</option>
                <option>Utility</option>
                <option>Supplier</option>
                <option>Pvt. Agency</option>
                <option>Research Organization</option>
                <option>Developer</option>
                <option>Consultant</option>
                <option>Promotional Organization</option>
                <option>Manufacturer</option>
              </select>
            </Field>

            <Field label="Any Other (Please specify)">
              <input 
                name="other" 
                placeholder="Specify if any" 
                className="membership-input"
                maxLength="200"
              />
            </Field>

            <h3 style={{ ...styles.customTitle, marginTop: 30 }}>
              Representative of Organization (For Institutional Members) (Give the names and addresses of 2 representatives)
            </h3>

            <Field label="Representative 1">
              <textarea 
                name="rep1" 
                placeholder="Enter name and address" 
                className="membership-textarea"
                style={{ minHeight: "120px" }}
                maxLength="500"
              />
            </Field>

            <Field label="Representative 2">
              <textarea 
                name="rep2" 
                placeholder="Enter name and address" 
                className="membership-textarea"
                style={{ minHeight: "120px" }}
                maxLength="500"
              />
            </Field>

            <Field label="Experience with Specific reference to Water Resources Development/Dam Construction etc">
              <textarea 
                name="experience" 
                placeholder="Describe your organization's experience"
                className="membership-textarea"
                maxLength="1000"
              />
            </Field>

            <Field label="GST No. of the Organisation/ Institution (If applicable)" error={errors.gst}>
              <input 
                name="gst" 
                placeholder="Enter 15-character GST Number" 
                className="membership-input"
                maxLength="15"
                style={{ textTransform: 'uppercase' }}
              />
            </Field>

            {Object.keys(errors).length > 0 && (
              <div className="membership-required-alert">
                <strong>⚠️ Please correct the errors above before submitting</strong>
              </div>
            )}

            <button type="submit" className="membership-submit-btn">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  customTitle: {
    fontSize: "22px",
    color: "#1a237e",
    fontWeight: 600,
  }
};

export default InstitutionalMembershipForm;