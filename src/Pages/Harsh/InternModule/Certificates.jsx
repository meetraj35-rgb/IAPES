
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";
import "../../../Style/Harsh/Certificates.css";

// Available Documents

const documents = [
  {
    type: "Offer Letter",
    title: "Internship Offer Letter",
    icon: "envelope-paper",
    description:
      "Official internship offer provided by the organization.",
  },
  {
    type: "Completion Certificate",
    title: "Internship Completion Certificate",
    icon: "award",
    description:
      "Official certificate after completing the internship.",
  },
  {
    type: "Completion Letter",
    title: "Internship Completion Letter",
    icon: "file-earmark-text",
    description:
      "Completion letter provided by the organization.",
  },
];

// Date Format

function formatDate(value) {
  if (!value) return "Not specified";

  return new Date(`${value}T00:00:00`)
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
}

// Certificate Message

function documentMessage(record) {
  if (record.document_type === "Offer Letter") {
    return `We are pleased to offer you an internship in ${record.domain}.`;
  }

  return `This is to certify that ${record.recipient_name} has successfully completed the internship in ${record.domain}.`;
}

function Certificates() {

  const [records, setRecords] = useState([]);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(true);
  const [printing, setPrinting] = useState(false);
  const [previewLoading, setPreviewLoading] =
    useState(false);

  const [error, setError] = useState("");

  const dialogRef = useRef(null);

  // =====================================
  // FETCH CERTIFICATES FROM SUPABASE
  // =====================================

  const fetchCertificates = useCallback(async () => {

    setLoading(true);
    setError("");
    setPreview(null);

    try {

      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error("Please login first.");
      }

      const userId = authData.user.id;

      // Verify Intern Account

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role, status")
          .eq("id", userId)
          .single();

      if (profileError) {
        throw profileError;
      }

      if (
        profile.role !== "intern" ||
        profile.status !== "active"
      ) {
        throw new Error(
          "Active intern account required."
        );
      }

      // Fetch Intern Documents

      const { data, error: certificateError } =
        await supabase
          .from("intern_certificates")
          .select("*")
          .eq("intern_id", userId)
          .order("created_at", {
            ascending: false,
          });

      if (certificateError) {
        throw certificateError;
      }

      setRecords(data || []);

    } catch (err) {

      console.error(
        "Certificate Fetch Error:",
        err.message
      );

      setRecords([]);
      setError(err.message);

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {
    fetchCertificates();
  }, [fetchCertificates]);

  // =====================================
  // GET DOCUMENT FUNCTION
  // =====================================

  function getDocument(type) {

    return records.find(
      (record) => record.document_type === type
    );

  }

  // =====================================
  // VERIFY CURRENT DOCUMENT STATUS
  // =====================================

  async function getIssuedDocument(record) {

    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData.user) {
      throw new Error("Please login again.");
    }

    const { data, error } = await supabase
      .from("intern_certificates")
      .select("*")
      .eq("id", record.id)
      .eq("intern_id", authData.user.id)
      .eq("status", "Issued")
      .single();

    if (error || !data) {
      throw new Error(
        "This document is no longer available."
      );
    }

    return data;
  }

  // =====================================
  // OPEN CERTIFICATE PREVIEW
  // =====================================

  async function handlePreview(record) {

    if (previewLoading || printing) return;

    setError("");

    if (!record || record.status !== "Issued") {
      setError("This document is not available.");
      return;
    }

    setPreviewLoading(true);

    try {

      const document =
        await getIssuedDocument(record);

      setPreview(document);

    } catch (err) {

      await fetchCertificates();
      setError(err.message);

    } finally {

      setPreviewLoading(false);

    }
  }

  // Open Native Modal

  useEffect(() => {

    const dialog = dialogRef.current;

    if (preview && dialog && !dialog.open) {
      dialog.showModal();
    }

  }, [preview]);

  // Close Preview

  function closePreview() {

    setPreview(null);

  }

  // =====================================
  // PRINT AND SAVE AS PDF
  // =====================================

  async function printDocument(record) {

    if (
      printing ||
      !record ||
      record.status !== "Issued"
    ) {
      return;
    }

    setError("");

    const printWindow = window.open(
      "",
      "_blank",
      "width=1100,height=800"
    );

    if (!printWindow) {

      setError(
        "Please allow pop-ups to download your certificate."
      );

      return;
    }

    printWindow.opener = null;

    setPrinting(true);

    try {

      // Recheck Certificate Status

      const data =
        await getIssuedDocument(record);

      const doc = printWindow.document;

      doc.title = data.document_number;

      // Print Styling

      const style = doc.createElement("style");

      style.textContent = `

        @page {
          size: A4 landscape;
          margin: 12mm;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 20px;
          background: white;
          color: #172554;
          font-family: Georgia, serif;
        }

        .certificate {
          border: 9px double #b89548;
          padding: 30px;
          text-align: center;
          overflow-wrap: anywhere;
          break-inside: avoid;
        }

        h1 {
          font-size: 36px;
          margin: 12px 0;
          color: #172554;
        }

        h2 {
          font-size: 25px;
          margin: 15px 0;
        }

        p {
          font-size: 16px;
          line-height: 1.6;
          margin: 10px 0;
        }

        .recipient {
          font-size: 38px;
          color: #a17b32;
          font-style: italic;
          font-weight: bold;
        }

        .demo {
          color: #dc2626;
          font-size: 14px;
          font-weight: bold;
        }

        .reference {
          font-size: 11px;
          color: #64748b;
        }

        @media print {
          body {
            padding: 0;
          }

          * {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }

      `;

      doc.head.appendChild(style);

      const certificate = doc.createElement("div");

      certificate.className = "certificate";

      // Add Safe Certificate Text

      function addText(tag, text, className) {

        const element = doc.createElement(tag);

        element.textContent = text;

        if (className) {
          element.className = className;
        }

        certificate.appendChild(element);

      }

      if (data.is_demo) {

        addText(
          "p",
          "DEMO DOCUMENT — NOT OFFICIAL",
          "demo"
        );

      }

      addText("h1", data.organization);

      addText(
        "h2",
        `Internship ${data.document_type}`
      );

      addText(
        "p",
        data.document_type === "Offer Letter"
          ? "Issued to"
          : "Presented to"
      );

      addText(
        "h1",
        data.recipient_name,
        "recipient"
      );

      addText("p", documentMessage(data));

      addText(
        "p",
        `Internship Domain: ${data.domain}`
      );

      addText(
        "p",
        `Duration: ${formatDate(data.start_date)} to ${formatDate(data.end_date)}`
      );

      addText(
        "p",
        `Issue Date: ${formatDate(data.issue_date)}`
      );

      addText(
        "p",
        `Authorized By: ${data.authorized_by}`
      );

      addText(
        "p",
        `Document ID: ${data.document_number}`,
        "reference"
      );

      doc.body.replaceChildren(certificate);

      printWindow.focus();
      printWindow.print();

    } catch (err) {

      printWindow.close();

      await fetchCertificates();

      setError(err.message);

    } finally {

      setPrinting(false);

    }

  }

  // =====================================
  // MAIN CERTIFICATES PAGE
  // =====================================

  return (

    <WorkspaceLayout
      title="Certificates"
      description="View and download your internship certificates and official documents."
    >

      {/* Error Message */}

      {error && (

        <div
          className="alert alert-danger"
          role="alert"
        >

          <i className="bi bi-exclamation-circle"></i>

          {" "}{error}

        </div>

      )}

      {/* Page Heading */}

      <div className="iw-toolbar">

        <h2>My Documents</h2>

        <button
          type="button"
          className="iw-btn"
          onClick={fetchCertificates}
          disabled={
            loading ||
            printing ||
            previewLoading
          }
        >

          <i className="bi bi-arrow-clockwise"></i>

          Refresh

        </button>

      </div>

      {/* Loading State */}

      {loading ? (

        <div className="iw-card text-center py-5">

          <div
            className="spinner-border text-primary"
            role="status"
          ></div>

          <p className="mt-3">
            Loading your certificates...
          </p>

        </div>

      ) : (

        /* Certificate Cards */

        <div className="iw-two-grid">

          {documents.map((document) => {

            const record =
              getDocument(document.type);

            const issued =
              record?.status === "Issued";

            return (

              <div
                className="iw-card iap-cert-card"
                key={document.type}
              >

                <div className="iw-square-icon">

                  <i
                    className={`bi bi-${document.icon}`}
                  ></i>

                </div>

                <h2>{document.title}</h2>

                <p>{document.description}</p>

                <span
                  className={`iap-cert-status ${
                    issued
                      ? "issued"
                      : record?.status === "Revoked"
                      ? "revoked"
                      : "pending"
                  }`}
                >

                  <i
                    className={
                      issued
                        ? "bi bi-check-circle-fill"
                        : "bi bi-info-circle"
                    }
                  ></i>

                  {record?.status || "Not Issued"}

                </span>

                {record?.is_demo && (

                  <p className="iap-cert-demo">

                    Demo document — Not official

                  </p>

                )}

                {issued && (

                  <p className="mt-3">

                    <strong>Issue Date:</strong>

                    {" "}{formatDate(record.issue_date)}

                  </p>

                )}

                {/* Card Buttons */}

                <div className="iap-cert-actions">

                  <button
                    type="button"
                    className="iap-cert-preview-btn"
                    disabled={
                      !issued ||
                      printing ||
                      previewLoading
                    }
                    onClick={() =>
                      handlePreview(record)
                    }
                  >

                    <i className="bi bi-eye"></i>

                    Preview

                  </button>

                  <button
                    type="button"
                    className="iap-cert-download-btn"
                    disabled={
                      !issued ||
                      printing ||
                      previewLoading
                    }
                    onClick={() =>
                      printDocument(record)
                    }
                  >

                    <i className="bi bi-download"></i>

                    Save PDF

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      )}

      {/* =====================================
          CERTIFICATE PREVIEW POPUP MODAL
      ====================================== */}

      {preview && (

        <dialog
          ref={dialogRef}
          className="iap-cert-dialog"
          aria-labelledby="certificate-preview-title"
          onCancel={(e) => {
            e.preventDefault();
            closePreview();
          }}
        >

          {/* Modal Header */}

          <div className="iap-cert-modal-header">

            <h2 id="certificate-preview-title">

              <i className="bi bi-eye"></i>

              Document Preview

            </h2>

            <button
              type="button"
              className="iap-cert-close"
              aria-label="Close preview"
              onClick={closePreview}
            >

              <i className="bi bi-x-lg"></i>

            </button>

          </div>

          {/* Modal Body */}

          <div className="iap-cert-modal-body">

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <div className="iap-cert-paper">

              {preview.is_demo && (

                <div className="iap-cert-watermark">

                  DEMO DOCUMENT — NOT OFFICIAL

                </div>

              )}

              {/* Logo */}

              <img
                src={`${process.env.PUBLIC_URL}/images/iapes-logo.png`}
                alt="IAPES Logo"
                className="iap-cert-logo"
              />

              <i className="bi bi-award-fill iap-cert-award"></i>

              <h1>{preview.organization}</h1>

              <h2>

                Internship {preview.document_type}

              </h2>

              <div className="iap-cert-line"></div>

              <p>

                {preview.document_type === "Offer Letter"
                  ? "Issued to"
                  : "Presented to"}

              </p>

              <h1 className="iap-cert-name">

                {preview.recipient_name}

              </h1>

              <p className="iap-cert-message">

                {documentMessage(preview)}

              </p>

              <h3>{preview.domain}</h3>

              {/* Certificate Details */}

              <div className="iap-cert-details">

                <p>

                  <strong>Start Date:</strong>

                  {" "}{formatDate(preview.start_date)}

                </p>

                <p>

                  <strong>End Date:</strong>

                  {" "}{formatDate(preview.end_date)}

                </p>

              </div>

              {/* Authorization Details */}

              <div className="iap-cert-signatures">

                <div>

                  <strong>

                    {formatDate(preview.issue_date)}

                  </strong>

                  <span>Issue Date</span>

                </div>

                <div>

                  <strong>

                    {preview.authorized_by}

                  </strong>

                  <span>Authorized By</span>

                </div>

              </div>

              <p className="iap-cert-reference">

                Document ID:

                {" "}{preview.document_number}

              </p>

            </div>

          </div>

          {/* Modal Footer */}

          <div className="iap-cert-modal-footer">

            <button
              type="button"
              className="iap-cert-preview-btn"
              onClick={closePreview}
            >

              <i className="bi bi-x-circle"></i>

              Close

            </button>

            <button
              type="button"
              className="iap-cert-download-btn"
              disabled={printing}
              onClick={() =>
                printDocument(preview)
              }
            >

              <i className="bi bi-printer"></i>

              {printing
                ? "Preparing..."
                : "Print / Save PDF"}

            </button>

          </div>

        </dialog>

      )}

      {/* Certificate Information */}

      <div className="iw-card mt-4">

        <h2>

          <i className="bi bi-info-circle"></i>

          {" "}Certificate Information

        </h2>

        <p>
          Internship documents become available
          after administrator approval.
        </p>

        <p>
          Completion certificates are issued
          after verification of internship completion.
        </p>

        <p>
          Revoked documents cannot be downloaded
          again from this portal.
        </p>

      </div>

    </WorkspaceLayout>

  );
}

export default Certificates;
