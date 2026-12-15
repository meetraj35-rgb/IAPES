
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";
import "../../../Style/Harsh/Certificates.css";

// =====================================
// AVAILABLE DOCUMENTS
// =====================================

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
      "Official certificate after successfully completing the internship.",
  },
  {
    type: "Completion Letter",
    title: "Internship Completion Letter",
    icon: "file-earmark-text",
    description:
      "Official completion letter provided by the organization.",
  },
];

// =====================================
// DATE FORMAT
// =====================================

function formatDate(value) {
  if (!value) return "Not specified";

  return new Date(
    `${value}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// =====================================
// INTERNSHIP DURATION
// =====================================

function getDuration(start, end) {
  if (!start || !end || end < start) return "—";

  const days =
    Math.round(
      (
        Date.parse(`${end}T00:00:00Z`) -
        Date.parse(`${start}T00:00:00Z`)
      ) / 86400000
    ) + 1;

  return `${days} Days`;
}

// =====================================
// DOCUMENT MESSAGE
// =====================================

function documentMessage(record) {
  if (record.document_type === "Offer Letter") {
    return `We are pleased to offer you an internship in ${record.domain} at ${record.organization}. We look forward to your participation in the internship program.`;
  }

  return `This is to certify that ${record.recipient_name} has successfully completed the internship in ${record.domain} at ${record.organization}.`;
}

// =====================================
// SECURE DATABASE FETCH
// =====================================

async function loadDocuments() {
  const { data, error } = await supabase.rpc(
    "get_my_certificates"
  );

  if (error) throw error;

  if (!Array.isArray(data)) {
    throw new Error("Invalid certificate response.");
  }

  return data;
}

// =====================================
// MAIN COMPONENT
// =====================================

export default function Certificates() {

  const [records, setRecords] = useState([]);

  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(true);

  const [printing, setPrinting] = useState(false);

  const [previewLoading, setPreviewLoading] =
    useState(false);

  const [loadFailed, setLoadFailed] =
    useState(false);

  const [error, setError] = useState("");

  const dialogRef = useRef(null);

  const logoUrl =
    `${process.env.PUBLIC_URL || ""}/images/iapes-logo.png`;

  // =====================================
  // FETCH CERTIFICATES
  // =====================================

  const fetchCertificates = useCallback(async () => {

    setLoading(true);
    setLoadFailed(false);
    setError("");
    setPreview(null);

    try {

      const data = await loadDocuments();

      setRecords(data);

    } catch (err) {

      console.error(
        "Certificate Fetch Error:",
        err.message
      );

      setRecords([]);
      setLoadFailed(true);

      setError(
        err.message || "Unable to load certificates."
      );

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    fetchCertificates();

  }, [fetchCertificates]);

  // =====================================
  // GET DOCUMENT BY TYPE
  // =====================================

  function getDocument(type) {

    return records.find(
      record => record.document_type === type
    );

  }

  // =====================================
  // VERIFY CURRENT DOCUMENT STATUS
  // =====================================

  async function getIssuedDocument(record) {

    const data = await loadDocuments();

    setRecords(data);

    const current = data.find(
      item =>
        item.id === record.id &&
        item.status === "Issued"
    );

    if (!current) {

      throw new Error(
        "This document is no longer available."
      );

    }

    return current;

  }

  // =====================================
  // OPEN CERTIFICATE PREVIEW
  // =====================================

  async function handlePreview(record) {

    if (
      loading ||
      printing ||
      previewLoading ||
      !record ||
      record.status !== "Issued"
    ) return;

    setError("");
    setPreviewLoading(true);

    try {

      const current =
        await getIssuedDocument(record);

      setPreview(current);

    } catch (err) {

      await fetchCertificates();

      setError(err.message);

    } finally {

      setPreviewLoading(false);

    }

  }

  // =====================================
  // NATIVE DIALOG
  // =====================================

  useEffect(() => {

    const dialog = dialogRef.current;

    if (preview && dialog && !dialog.open) {

      dialog.showModal();

    }

  }, [preview]);

  function closePreview() {

    if (dialogRef.current?.open) {

      dialogRef.current.close();

    }

    setPreview(null);

  }

  // =====================================
  // PRINT / SAVE CERTIFICATE PDF
  // =====================================

  async function printDocument(record) {

    if (
      loading ||
      printing ||
      previewLoading ||
      !record ||
      record.status !== "Issued"
    ) return;

    setError("");

    const printWindow = window.open(
      "",
      "_blank",
      "width=1100,height=850"
    );

    if (!printWindow) {

      setError(
        "Please allow browser pop-ups to save the PDF."
      );

      return;

    }

    printWindow.opener = null;

    setPrinting(true);

    try {

      // Verify document before printing

      const current =
        await getIssuedDocument(record);

      const doc = printWindow.document;

      doc.title = current.document_number;

      // =====================================
      // PDF PRINT STYLING
      // =====================================

      const style = doc.createElement("style");

      style.textContent = `

        @page {
          size: A4 landscape;
          margin: 10mm;
        }

        * {
          box-sizing: border-box;
          print-color-adjust: exact;
          -webkit-print-color-adjust: exact;
        }

        body {
          margin: 0;
          padding: 0;
          background: #ffffff;
          color: #172554;
          font-family: Georgia, serif;
        }

        .certificate {
          width: 100%;
          padding: 25px 35px;
          border: 9px double #b89548;
          background: linear-gradient(
            135deg,
            #fffdf5,
            #ffffff,
            #fff8e7
          );
          text-align: center;
          overflow-wrap: anywhere;
          break-inside: avoid;
        }

        .logo {
          max-width: 150px;
          max-height: 60px;
          object-fit: contain;
          margin: 0 auto 10px;
        }

        h1 {
          font-size: 34px;
          color: #172554;
          margin: 10px 0;
        }

        h2 {
          font-size: 24px;
          text-transform: uppercase;
          color: #a17b32;
          margin: 12px 0;
        }

        h3 {
          font-size: 21px;
          color: #172554;
          margin: 12px 0;
        }

        p {
          font-size: 14px;
          line-height: 1.6;
          margin: 8px 0;
          color: #475569;
        }

        .recipient {
          font-size: 38px;
          color: #a17b32;
          font-style: italic;
          font-weight: bold;
          margin: 15px 0;
        }

        .divider {
          width: 75%;
          height: 2px;
          margin: 15px auto;
          background: linear-gradient(
            90deg,
            transparent,
            #b89548,
            transparent
          );
        }

        .demo {
          background: #fee2e2;
          color: #b91c1c;
          font-size: 12px;
          font-family: Arial, sans-serif;
          font-weight: bold;
          padding: 8px;
          margin-bottom: 15px;
        }

        .signatures {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          max-width: 650px;
          margin: 25px auto 10px;
        }

        .signature {
          border-top: 2px solid #b89548;
          padding-top: 10px;
        }

        .signature strong {
          display: block;
          font-size: 16px;
        }

        .signature span {
          display: block;
          color: #64748b;
          font-size: 12px;
          margin-top: 5px;
        }

        .reference {
          color: #64748b;
          font-size: 10px;
          font-family: Arial, sans-serif;
          margin-top: 15px;
        }

      `;

      doc.head.appendChild(style);

      const paper = doc.createElement("div");

      paper.className = "certificate";

      // Safe text rendering

      function addText(
        tag,
        text,
        className = "",
        parent = paper
      ) {

        const element = doc.createElement(tag);

        element.textContent = text;

        if (className) {
          element.className = className;
        }

        parent.appendChild(element);

        return element;

      }

      // Demo Watermark

      if (current.is_demo) {

        addText(
          "div",
          "Techstrota DOCUMENT — NOT OFFICIAL",
          "demo"
        );

      }

      // Organization Logo

      const logo = doc.createElement("img");

      logo.className = "logo";

      logo.alt = "IAPES Logo";

      logo.src = new URL(
        logoUrl,
        window.location.origin
      ).href;

      logo.onerror = () => logo.remove();

      paper.appendChild(logo);

      // Certificate Heading

      addText("h1", current.organization);

      addText(
        "h2",
        `Internship ${current.document_type}`
      );

      addText("div", "", "divider");

      addText(
        "p",
        current.document_type === "Offer Letter"
          ? "Issued to"
          : "Presented to"
      );

      addText(
        "h1",
        current.recipient_name,
        "recipient"
      );

      addText(
        "p",
        documentMessage(current)
      );

      addText("h3", current.domain);

      // Internship Details

      addText(
        "p",
        `Internship Period: ${formatDate(
          current.start_date
        )} to ${formatDate(
          current.end_date
        )}`
      );

      addText(
        "p",
        `Duration: ${getDuration(
          current.start_date,
          current.end_date
        )}`
      );

      // Authorized Signatures

      const signatures = doc.createElement("div");

      signatures.className = "signatures";

      const issueSignature =
        doc.createElement("div");

      issueSignature.className = "signature";

      addText(
        "strong",
        formatDate(current.issue_date),
        "",
        issueSignature
      );

      addText(
        "span",
        "Issue Date",
        "",
        issueSignature
      );

      const authorizedSignature =
        doc.createElement("div");

      authorizedSignature.className = "signature";

      addText(
        "strong",
        current.authorized_by,
        "",
        authorizedSignature
      );

      addText(
        "span",
        "Authorized Signatory",
        "",
        authorizedSignature
      );

      signatures.appendChild(issueSignature);

      signatures.appendChild(authorizedSignature);

      paper.appendChild(signatures);

      addText(
        "p",
        `Document ID: ${current.document_number}`,
        "reference"
      );

      doc.body.replaceChildren(paper);

      // Wait for logo before opening print

      if (typeof logo.decode === "function") {

        await logo.decode().catch(() => {});

      }

      // Recheck status before print

      await getIssuedDocument(current);

      printWindow.focus();

      printWindow.print();

    } catch (err) {

      printWindow.close();

      await fetchCertificates();

      setError(
        err.message || "Unable to print document."
      );

    } finally {

      setPrinting(false);

    }

  }

  // =====================================
  // CERTIFICATE STATISTICS
  // =====================================

  const issuedCount = documents.filter(
    document =>
      getDocument(document.type)?.status === "Issued"
  ).length;

  const revokedCount = documents.filter(
    document =>
      getDocument(document.type)?.status === "Revoked"
  ).length;

  const notIssuedCount =
    documents.length - issuedCount - revokedCount;

  const busy =
    loading || printing || previewLoading;

  // =====================================
  // MAIN CERTIFICATES UI
  // =====================================

  return (

    <WorkspaceLayout

      title="Certificates"

      description="View and download your internship certificates, offer letters and official documents."

    >

      {/* Error Message */}

      {error && (

        <div
          className="alert alert-danger"
          role="alert"
        >

          <i className="bi bi-exclamation-circle" />

          {" "}{error}

        </div>

      )}

      {/* Certificate Statistics */}

      <div className="row g-3 mb-4">

        <div className="col-6 col-lg-3">

          <div className="iw-card h-100">

            <div className="iw-square-icon">

              <i className="bi bi-files" />

            </div>

            <p className="mt-3 mb-1">

              Total Document Types

            </p>

            <h2>{documents.length}</h2>

          </div>

        </div>

        <div className="col-6 col-lg-3">

          <div className="iw-card h-100">

            <div className="iw-square-icon">

              <i className="bi bi-check-circle-fill text-success" />

            </div>

            <p className="mt-3 mb-1">

              Issued Documents

            </p>

            <h2>

              {loading || loadFailed
                ? "—"
                : issuedCount}

            </h2>

          </div>

        </div>

        <div className="col-6 col-lg-3">

          <div className="iw-card h-100">

            <div className="iw-square-icon">

              <i className="bi bi-hourglass-split text-warning" />

            </div>

            <p className="mt-3 mb-1">

              Not Issued

            </p>

            <h2>

              {loading || loadFailed
                ? "—"
                : notIssuedCount}

            </h2>

          </div>

        </div>

        <div className="col-6 col-lg-3">

          <div className="iw-card h-100">

            <div className="iw-square-icon">

              <i className="bi bi-x-circle-fill text-danger" />

            </div>

            <p className="mt-3 mb-1">

              Revoked Documents

            </p>

            <h2>

              {loading || loadFailed
                ? "—"
                : revokedCount}

            </h2>

          </div>

        </div>

      </div>

      {/* Page Toolbar */}

      <div className="iw-toolbar">

        <h2>My Documents</h2>

        <button
          type="button"
          className="iw-btn"
          disabled={busy}
          onClick={fetchCertificates}
        >

          <i className="bi bi-arrow-clockwise" />

          {" "}

          {loading ? "Loading..." : "Refresh"}

        </button>

      </div>

      {/* Loading State */}

      {loading ? (

        <div className="iw-card text-center py-5">

          <div
            className="spinner-border text-primary"
            role="status"
            aria-label="Loading certificates"
          />

          <p className="mt-3">

            Loading your certificates...

          </p>

        </div>

      ) : loadFailed ? (

        <div className="iw-card text-center py-5">

          <i className="bi bi-exclamation-triangle fs-1 text-danger" />

          <h3 className="mt-3">

            Unable to Load Documents

          </h3>

          <p>

            Please check your account or database connection.

          </p>

          <button
            type="button"
            className="iw-btn"
            onClick={fetchCertificates}
          >

            Try Again

          </button>

        </div>

      ) : (

        /* Certificate Cards */

        <div className="iw-two-grid">

          {documents.map(document => {

            const record =
              getDocument(document.type);

            const issued =
              record?.status === "Issued";

            const revoked =
              record?.status === "Revoked";

            return (

              <div

                className="iw-card iap-cert-card"

                key={document.type}

              >

                {/* Document Icon */}

                <div className="iw-square-icon">

                  <i
                    className={`bi bi-${document.icon}`}
                  />

                </div>

                {/* Title */}

                <h2>{document.title}</h2>

                <p>{document.description}</p>

                {/* Status Badge */}

                <span

                  className={`iap-cert-status ${
                    issued
                      ? "issued"
                      : revoked
                      ? "revoked"
                      : "pending"
                  }`}

                >

                  <i

                    className={`bi ${
                      issued
                        ? "bi-check-circle-fill"
                        : revoked
                        ? "bi-x-circle-fill"
                        : "bi-hourglass-split"
                    }`}

                  />

                  {record?.status || "Not Issued"}

                </span>

                {/* Demo Notice */}

                {record?.is_demo && (

                  <p className="iap-cert-demo">

                    Techstrota Document — Not Official

                  </p>

                )}

                {/* Issued Document Details */}

                {issued && (

                  <div className="mt-2">

                    <p>

                      <strong>Recipient:</strong>

                      {" "}{record.recipient_name}

                    </p>

                    <p>

                      <strong>Domain:</strong>

                      {" "}{record.domain}

                    </p>

                    <p>

                      <strong>Issue Date:</strong>

                      {" "}{formatDate(record.issue_date)}

                    </p>

                    <p>

                      <strong>Duration:</strong>

                      {" "}{getDuration(
                        record.start_date,
                        record.end_date
                      )}

                    </p>

                    <p>

                      <strong>Document ID:</strong>

                      {" "}{record.document_number}

                    </p>

                  </div>

                )}

                {/* Pending Message */}

                {!record && (

                  <p>

                    Your document has not been issued
                    by the administrator yet.

                  </p>

                )}

                {/* Revoked Message */}

                {revoked && (

                  <p className="text-danger">

                    This document has been revoked
                    by the administrator.

                  </p>

                )}

                {/* Action Buttons */}

                <div className="iap-cert-actions">

                  <button

                    type="button"

                    className="iap-cert-preview-btn"

                    disabled={!issued || busy}

                    onClick={() =>
                      handlePreview(record)
                    }

                  >

                    <i className="bi bi-eye" />

                    Preview

                  </button>

                  <button

                    type="button"

                    className="iap-cert-download-btn"

                    disabled={!issued || busy}

                    onClick={() =>
                      printDocument(record)
                    }

                  >

                    <i className="bi bi-download" />

                    Save PDF

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      )}

      {/* =====================================
          CERTIFICATE PREVIEW DIALOG
      ====================================== */}

      {preview && (

        <dialog

          ref={dialogRef}

          className="iap-cert-dialog"

          aria-labelledby="certificate-preview-title"

          onClose={() => setPreview(null)}

          onCancel={event => {

            event.preventDefault();

            closePreview();

          }}

        >

          {/* Modal Header */}

          <div className="iap-cert-modal-header">

            <h2 id="certificate-preview-title">

              <i className="bi bi-eye" />

              Document Preview

            </h2>

            <button

              type="button"

              className="iap-cert-close"

              aria-label="Close preview"

              onClick={closePreview}

            >

              <i className="bi bi-x-lg" />

            </button>

          </div>

          {/* Modal Body */}

          <div className="iap-cert-modal-body">

            {error && (

              <div className="alert alert-danger">

                {error}

              </div>

            )}

            {/* Certificate Paper */}

            <div className="iap-cert-paper">

              {/* Demo Watermark */}

              {preview.is_demo && (

                <div className="iap-cert-watermark">

                  Techstrota DOCUMENT — NOT OFFICIAL

                </div>

              )}

              {/* IAPES Logo */}

              <img

                src={logoUrl}

                alt="IAPES Logo"

                className="iap-cert-logo"

                onError={event => {

                  event.currentTarget.style.display =
                    "none";

                }}

              />

              {/* Award Icon */}

              <i

                className={`bi ${
                  preview.document_type === "Offer Letter"
                    ? "bi-envelope-paper-fill"
                    : "bi-award-fill"
                } iap-cert-award`}

              />

              {/* Organization */}

              <h1>{preview.organization}</h1>

              {/* Document Title */}

              <h2>

                Internship {preview.document_type}

              </h2>

              <div className="iap-cert-line" />

              <p>

                {preview.document_type === "Offer Letter"

                  ? "Issued to"

                  : "This certificate is presented to"}

              </p>

              {/* Intern Name */}

              <h1 className="iap-cert-name">

                {preview.recipient_name}

              </h1>

              {/* Certificate Message */}

              <p className="iap-cert-message">

                {documentMessage(preview)}

              </p>

              {/* Internship Domain */}

              <h3>{preview.domain}</h3>

              {/* Internship Details */}

              <div className="iap-cert-details">

                <p>

                  <strong>Start Date:</strong>

                  {" "}{formatDate(preview.start_date)}

                </p>

                <p>

                  <strong>End Date:</strong>

                  {" "}{formatDate(preview.end_date)}

                </p>

                <p>

                  <strong>Duration:</strong>

                  {" "}{getDuration(
                    preview.start_date,
                    preview.end_date
                  )}

                </p>

              </div>

              {/* Authorized Signature */}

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

                  <span>Authorized Signatory</span>

                </div>

              </div>

              {/* Reference Number */}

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

              <i className="bi bi-x-circle" />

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

              <i className="bi bi-printer" />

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

          <i className="bi bi-info-circle" />

          {" "}Certificate Information

        </h2>

        <p>

          Internship documents become available after
          issuance by the administrator.

        </p>

        <p>

          Offer letters are available after the
          administrator links your verified intern account.

        </p>

        <p>

          Completion certificates are issued after
          verification of internship completion.

        </p>

        <p>

          Revoked documents cannot be downloaded
          again from this portal.

        </p>

        <p className="mb-0">

          Techstrota documents are for testing purposes
          and are not official certificates.

        </p>

      </div>

    </WorkspaceLayout>

  );

}
