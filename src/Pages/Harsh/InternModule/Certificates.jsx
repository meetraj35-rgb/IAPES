
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import WorkspaceLayout from "./WorkspaceLayout";
import supabase from "../../../config/supabase";
import "../../../Style/Harsh/Certificates.css";

// Available Document Types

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

// Format Date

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

// Fetch Documents Using Secure RPC

async function loadDocuments() {

  const { data: authData, error: authError } =
    await supabase.auth.getUser();

  if (authError || !authData?.user) {

    throw new Error(
      "Please login to your intern account."
    );

  }

  const { data, error } = await supabase.rpc(
    "get_my_certificates"
  );

  if (error) throw error;

  return data || [];

}

export default function Certificates() {

  const [records, setRecords] = useState([]);

  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(true);

  const [printing, setPrinting] = useState(false);

  const [previewLoading, setPreviewLoading] =
    useState(false);

  const [error, setError] = useState("");

  const [loadFailed, setLoadFailed] =
    useState(false);

  const dialogRef = useRef(null);


  // =====================================
  // FETCH CERTIFICATES FROM SUPABASE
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
        err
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
  // FIND CERTIFICATE BY DOCUMENT TYPE
  // =====================================

  function getDocument(type) {

    const matchingRecords = records.filter(
      (record) => record.document_type === type
    );

    return (

      matchingRecords.find(
        (record) => record.status === "Issued"
      ) ||

      matchingRecords.find(
        (record) => record.status === "Revoked"
      ) ||

      null

    );

  }


  // =====================================
  // VERIFY CURRENT DOCUMENT STATUS
  // =====================================

  async function getIssuedDocument(record) {

    const latestRecords = await loadDocuments();

    setRecords(latestRecords);

    const currentDocument = latestRecords.find(

      (item) =>

        item.id === record.id &&

        item.status === "Issued"

    );

    if (!currentDocument) {

      throw new Error(
        "This document is not issued or has been revoked."
      );

    }

    return currentDocument;

  }


  // =====================================
  // OPEN CERTIFICATE PREVIEW
  // =====================================

  async function handlePreview(record) {

    if (
      loading ||
      printing ||
      previewLoading
    ) return;

    setError("");

    if (!record || record.status !== "Issued") {

      setError("This document is not available.");

      return;

    }

    setPreviewLoading(true);

    try {

      const currentDocument =
        await getIssuedDocument(record);

      setPreview(currentDocument);

    } catch (err) {

      setPreview(null);

      setError(err.message);

    } finally {

      setPreviewLoading(false);

    }

  }


  // Open Native Dialog

  useEffect(() => {

    const dialog = dialogRef.current;

    if (preview && dialog && !dialog.open) {

      dialog.showModal();

    }

  }, [preview]);


  // Close Preview

  function closePreview() {

    if (dialogRef.current?.open) {

      dialogRef.current.close();

    }

    setPreview(null);

  }


  // =====================================
  // PRINT AND SAVE PDF
  // =====================================

  async function printDocument(record) {

    if (
      printing ||
      loading ||
      !record ||
      record.status !== "Issued"
    ) return;

    setError("");

    const printWindow = window.open(

      "",

      "_blank",

      "width=1100,height=800"

    );

    if (!printWindow) {

      setError(
        "Please allow browser pop-ups to save your certificate."
      );

      return;

    }

    printWindow.opener = null;

    setPrinting(true);

    try {

      // Verify document is still issued

      const data =
        await getIssuedDocument(record);

      const doc = printWindow.document;

      doc.title = data.document_number;

      const style = doc.createElement("style");

      style.textContent = `

        @page {
          size: A4 landscape;
          margin: 12mm;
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
          padding: 28px;
          border: 9px double #b89548;
          background: #fffdf5;
          text-align: center;
          overflow-wrap: anywhere;
          break-inside: avoid;
        }

        h1 {
          margin: 12px 0;
          font-size: 36px;
          color: #172554;
        }

        h2 {
          margin: 15px 0;
          font-size: 26px;
          color: #a17b32;
        }

        p {
          font-size: 16px;
          line-height: 1.6;
          margin: 12px 0;
        }

        .recipient {
          font-size: 40px;
          font-style: italic;
          color: #a17b32;
        }

        .demo {
          color: #dc2626;
          font-size: 14px;
          font-weight: bold;
        }

        .reference {
          color: #64748b;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .signature {
          margin-top: 25px;
          font-weight: bold;
        }

      `;

      doc.head.appendChild(style);

      const certificate =
        doc.createElement("div");

      certificate.className = "certificate";

      // Add safe text to certificate

      function addText(tag, text, className) {

        const element = doc.createElement(tag);

        element.textContent = text;

        if (className) {

          element.className = className;

        }

        certificate.appendChild(element);

      }

      // Demo Watermark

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

      addText(

        "p",

        documentMessage(data)

      );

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

        `Authorized By: ${data.authorized_by}`,

        "signature"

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

      setPreview(null);

      setError(err.message);

    } finally {

      setPrinting(false);

    }

  }


  // =====================================
  // CERTIFICATE STATISTICS
  // =====================================

  const issuedCount = records.filter(

    (record) => record.status === "Issued"

  ).length;


  const revokedCount = records.filter(

    (record) => record.status === "Revoked"

  ).length;


  const notIssuedCount = documents.filter(

    (document) => !getDocument(document.type)

  ).length;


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

          <i className="bi bi-exclamation-circle" />

          {" "}{error}

        </div>

      )}


      {/* Statistics */}

      <div className="iw-stats">

        {[
          [
            "files",
            "Total Documents",
            documents.length,
          ],
          [
            "award",
            "Issued",
            issuedCount,
          ],
          [
            "hourglass-split",
            "Not Issued",
            notIssuedCount,
          ],
          [
            "x-circle",
            "Revoked",
            revokedCount,
          ],
        ].map(([icon, label, value]) => (

          <div
            className="iw-stat"
            key={label}
          >

            <i className={`bi bi-${icon}`} />

            <h2>

              {loading || loadFailed
                ? "—"
                : value}

            </h2>

            <p>{label}</p>

          </div>

        ))}

      </div>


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

          <i className="bi bi-arrow-clockwise" />

          {" "}Refresh

        </button>

      </div>


      {/* Loading State */}

      {loading ? (

        <div className="iw-card text-center py-5">

          <div
            className="spinner-border text-primary"
            role="status"
          />

          <p className="mt-3">

            Loading your certificates...

          </p>

        </div>

      ) : loadFailed ? (

        <div className="iw-card text-center py-5">

          <i className="bi bi-exclamation-circle fs-1" />

          <h3 className="mt-3">

            Unable to Load Documents

          </h3>

          <p>

            Please check the error message and refresh.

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

          {documents.map((document) => {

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

                <div className="iw-square-icon">

                  <i
                    className={`bi bi-${document.icon}`}
                  />

                </div>

                <h2>{document.title}</h2>

                <p>{document.description}</p>


                {/* Certificate Status */}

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

                    className={

                      issued

                        ? "bi bi-check-circle-fill"

                        : revoked

                        ? "bi bi-x-circle"

                        : "bi bi-hourglass-split"

                    }

                  />

                  {record?.status || "Not Issued"}

                </span>


                {/* Demo Warning */}

                {record?.is_demo && (

                  <p className="iap-cert-demo">

                    Demo document — Not official

                  </p>

                )}


                {/* Document Information */}

                {issued && (

                  <div className="mt-3">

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

                    <p
                      style={{
                        overflowWrap: "anywhere",
                      }}
                    >

                      <strong>Document ID:</strong>

                      {" "}{record.document_number}

                    </p>

                  </div>

                )}


                {!record && (

                  <p className="mt-3">

                    Waiting for administrator to issue
                    this document.

                  </p>

                )}


                {revoked && (

                  <p className="mt-3 text-danger">

                    This document has been revoked
                    by the administrator.

                  </p>

                )}


                {/* Certificate Buttons */}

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

                    <i className="bi bi-eye" />

                    {previewLoading
                      ? "Loading..."
                      : "Preview"}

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

                    <i className="bi bi-download" />

                    {printing
                      ? "Preparing..."
                      : "Save PDF"}

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      )}


      {/* =====================================
          CERTIFICATE PREVIEW MODAL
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

          onClose={() => setPreview(null)}

        >

          {/* Modal Header */}

          <div className="iap-cert-modal-header">

            <h2 id="certificate-preview-title">

              <i className="bi bi-eye" />

              {" "}Document Preview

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

            <div className="iap-cert-paper">

              {/* Demo Warning */}

              {preview.is_demo && (

                <div className="iap-cert-watermark">

                  DEMO DOCUMENT — NOT OFFICIAL

                </div>

              )}


              {/* IAPES Logo */}

              <img

                src={`${process.env.PUBLIC_URL}/images/iapes-logo.png`}

                alt="IAPES Logo"

                className="iap-cert-logo"

                onError={(e) => {

                  e.currentTarget.style.display =
                    "none";

                }}

              />


              {/* Certificate Icon */}

              <i className="bi bi-award-fill iap-cert-award" />


              <h1>{preview.organization}</h1>


              <h2>

                Internship {preview.document_type}

              </h2>


              <div className="iap-cert-line" />


              <p>

                {preview.document_type === "Offer Letter"

                  ? "Issued to"

                  : "Presented to"}

              </p>


              {/* Intern Name */}

              <h1 className="iap-cert-name">

                {preview.recipient_name}

              </h1>


              <p className="iap-cert-message">

                {documentMessage(preview)}

              </p>


              <h3>{preview.domain}</h3>


              {/* Internship Duration */}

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


              {/* Document ID */}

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
          administrator approval.

        </p>

        <p>

          Completion certificates are issued after
          verification of internship completion.

        </p>

        <p>

          Click Refresh to check newly issued documents.

        </p>

        <p>

          Revoked documents cannot be downloaded again
          from this portal.

        </p>

      </div>

    </WorkspaceLayout>

  );

}
