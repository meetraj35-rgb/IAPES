import React, {
  useEffect,
  useState,
  useRef,
} from "react";

import { Link } from "react-router-dom";

import supabase from "../../config/supabase";

import "../../Style/Nisar/DocumentVerification.css";

// ==========================================
// STORAGE CONFIGURATION
// ==========================================

const BUCKET = "candidate-documents";

const MAX_SIZE = 5 * 1024 * 1024;

const allowedTypes = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

// ==========================================
// REQUIRED DOCUMENTS
// ==========================================

const requiredDocuments = [
  {
    type: "Resume",
    title: "Resume / CV",
    icon: "file-earmark-person",
    description:
      "Upload your latest professional resume.",
  },
  {
    type: "College ID",
    title: "College ID Card",
    icon: "person-vcard",
    description:
      "Upload your valid college identity card.",
  },
  {
    type: "Marksheet",
    title: "Academic Marksheet",
    icon: "file-earmark-text",
    description:
      "Upload your latest academic marksheet.",
  },
];

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
}

// ==========================================
// DOCUMENT VERIFICATION COMPONENT
// ==========================================

export default function DocumentVerification() {
  const [user, setUser] = useState(null);

  const [applications, setApplications] =
    useState([]);

  const [applicationId, setApplicationId] =
    useState("");

  const [documents, setDocuments] = useState([]);

  const [loading, setLoading] = useState(true);

  const [uploading, setUploading] = useState("");

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [refresh, setRefresh] = useState(0);

  const [pendingRegistration, setPendingRegistration] =
    useState(null);

  const activeUserRef = useRef(null);

  const authVersion = useRef(0);

  // ========================================
  // AUTHENTICATION
  // ========================================

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const nextUser = session?.user?.id || null;

        if (
          event === "SIGNED_OUT" ||
          event === "USER_UPDATED" ||
          (
            event === "SIGNED_IN" &&
            nextUser !== activeUserRef.current
          )
        ) {
          authVersion.current += 1;
          activeUserRef.current = nextUser;

          setUser(null);
          setDocuments([]);
          setApplications([]);
          setApplicationId("");
          setPendingRegistration(null);
          setUploading("");
          setSuccess("");
          setLoading(true);

          setRefresh((value) => value + 1);
        }
      }
    );

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  // ========================================
  // FETCH APPLICATIONS AND DOCUMENTS
  // ========================================

  useEffect(() => {
    let cancelled = false;

    const version = authVersion.current;

    const isCurrent = () =>
      !cancelled &&
      version === authVersion.current;

    async function fetchData() {
      setLoading(true);
      setError("");

      try {
        const {
          data: authData,
          error: authError,
        } = await supabase.auth.getUser();

        if (!isCurrent()) return;

        if (!authData?.user) {
          setUser(null);
          setApplications([]);
          setDocuments([]);

          return;
        }

        if (authError) throw authError;

        const currentUser = authData.user;

        activeUserRef.current = currentUser.id;

        setUser(currentUser);

        const [
          applicationsResult,
          documentsResult,
        ] = await Promise.all([

          supabase.rpc(
            "get_my_document_applications"
          ),

          supabase
            .from("candidate_documents")
            .select(
              "id, application_id, document_type, file_name, file_path, status, uploaded_at"
            )
            .eq("uploaded_by", currentUser.id)
            .order("uploaded_at", {
              ascending: false,
            })
            .order("id", {
              ascending: false,
            }),

        ]);

        if (applicationsResult.error) {
          throw applicationsResult.error;
        }

        if (documentsResult.error) {
          throw documentsResult.error;
        }

        if (!isCurrent()) return;

        const records =
          applicationsResult.data || [];

        setApplications(records);

        setDocuments(
          documentsResult.data || []
        );

        setApplicationId((previous) =>
          records.some(
            (item) => item.id === previous
          )
            ? previous
            : records[0]?.id || ""
        );

      } catch (err) {
        if (isCurrent()) {
          setApplications([]);
          setDocuments([]);

          setError(
            err.message ||
            "Unable to load documents."
          );
        }
      } finally {
        if (isCurrent()) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // ========================================
  // SAVE DOCUMENT METADATA
  // ========================================

  async function saveDocument(record) {
    const { data, error } = await supabase.rpc(
      "register_candidate_document",
      record
    );

    if (error) throw error;

    if (!data) {
      throw new Error(
        "Document registration not confirmed."
      );
    }

    return data;
  }

  // ========================================
  // UPLOAD DOCUMENT
  // ========================================

  async function handleUpload(event, type) {
    event.preventDefault();

    if (
      uploading ||
      pendingRegistration ||
      !user ||
      !applicationId
    ) {
      return;
    }

    setSuccess("");
    setError("");

    const formElement = event.currentTarget;

    const form = new FormData(formElement);

    const file = form.get("document");

    // File Validation

    if (!(file instanceof File) || !file.size) {
      setError("Please select a document.");
      return;
    }

    if (!allowedTypes[file.type]) {
      setError(
        "Only PDF, JPG, PNG and WEBP files are allowed."
      );
      return;
    }

    if (file.size > MAX_SIZE) {
      setError(
        "File size must not exceed 5 MB."
      );
      return;
    }

    if (file.name.length > 255) {
      setError("File name is too long.");
      return;
    }

    const version = authVersion.current;

    const isCurrent = () =>
      version === authVersion.current;

    setUploading(type);

    try {
      const extension = allowedTypes[file.type];

      const filePath =
        `${user.id}/${applicationId}/` +
        `${crypto.randomUUID()}.${extension}`;

      // Upload actual file to private storage

      const { error: uploadError } =
        await supabase.storage
          .from(BUCKET)
          .upload(filePath, file, {
            contentType: file.type,
            upsert: false,
          });

      if (uploadError) {
        throw uploadError;
      }

      if (!isCurrent()) return;

      // Save uploaded document details

      const record = {
        p_application_id: applicationId,
        p_document_type: type,
        p_file_name: file.name,
        p_file_path: filePath,
      };

      setPendingRegistration(record);

      await saveDocument(record);

      if (!isCurrent()) return;

      setPendingRegistration(null);

      setSuccess(
        `${type} uploaded successfully.`
      );

      formElement.reset();

      setRefresh((value) => value + 1);

    } catch (err) {
      if (isCurrent()) {
        setError(
          err.message ||
          "Document upload failed."
        );
      }
    } finally {
      if (isCurrent()) {
        setUploading("");
      }
    }
  }

  // ========================================
  // RETRY DOCUMENT REGISTRATION
  // ========================================

  async function retryRegistration() {
    if (!pendingRegistration || uploading) {
      return;
    }

    const version = authVersion.current;

    setUploading("Saving");
    setError("");

    try {
      await saveDocument(pendingRegistration);

      if (version !== authVersion.current) return;

      setPendingRegistration(null);

      setSuccess(
        "Document details saved successfully."
      );

      setRefresh((value) => value + 1);

    } catch (err) {
      if (version === authVersion.current) {
        setError(err.message);
      }
    } finally {
      if (version === authVersion.current) {
        setUploading("");
      }
    }
  }

  // ========================================
  // VIEW PRIVATE DOCUMENT
  // ========================================

  async function viewDocument(documentRecord) {
    setError("");

    const previewWindow =
      window.open("about:blank", "_blank");

    if (!previewWindow) {
      setError(
        "Please allow browser popups."
      );
      return;
    }

    previewWindow.opener = null;

    try {
      const { data, error } =
        await supabase.storage
          .from(BUCKET)
          .createSignedUrl(
            documentRecord.file_path,
            60
          );

      if (error) throw error;

      previewWindow.location.replace(
        data.signedUrl
      );

    } catch (err) {
      previewWindow.close();

      setError(
        err.message ||
        "Unable to open document."
      );
    }
  }

  // ========================================
  // FILTER CURRENT APPLICATION
  // ========================================

  const applicationDocuments =
    documents.filter(
      (item) =>
        item.application_id === applicationId
    );

  // Latest upload for each document type

  const latestDocuments =
    requiredDocuments.map((item) =>
      applicationDocuments.find(
        (doc) =>
          doc.document_type === item.type
      )
    ).filter(Boolean);

  const verifiedCount =
    latestDocuments.filter(
      (item) => item.status === "Verified"
    ).length;

  const pendingCount =
    latestDocuments.filter(
      (item) => item.status === "Pending"
    ).length;

  const rejectedCount =
    latestDocuments.filter(
      (item) => item.status === "Rejected"
    ).length;

  const statistics = [
    [
      "file-earmark",
      "Required Documents",
      requiredDocuments.length,
    ],
    [
      "cloud-check",
      "Uploaded Documents",
      latestDocuments.length,
    ],
    [
      "patch-check",
      "Verified Documents",
      verifiedCount,
    ],
    [
      "hourglass-split",
      "Pending Verification",
      pendingCount,
    ],
    [
      "x-circle",
      "Rejected Documents",
      rejectedCount,
    ],
  ];

  // ========================================
  // MAIN PAGE
  // ========================================

  return (
    <main className="ndv-page">

      {/* Hero Section */}

      <section className="ndv-hero">

        <div>
          <span>CANDIDATE PORTAL</span>

          <h1>Document Verification</h1>

          <p>
            Upload and track your internship
            verification documents securely.
          </p>
        </div>

        <i className="bi bi-folder-check" />

      </section>

      {/* Success Message */}

      {success && (
        <div
          className="ndv-success"
          role="status"
        >
          <i className="bi bi-check-circle-fill" />
          {" "}{success}
        </div>
      )}

      {/* Error Message */}

      {error && (
        <div
          className="ndv-error"
          role="alert"
        >
          <i className="bi bi-exclamation-circle" />
          {" "}{error}
        </div>
      )}

      {/* Retry Pending Registration */}

      {pendingRegistration && (
        <div className="ndv-panel ndv-retry">

          <p>
            File uploaded, but document details
            still need to be saved.
          </p>

          <button
            type="button"
            className="ndv-btn"
            disabled={Boolean(uploading)}
            onClick={retryRegistration}
          >
            Retry Save
          </button>

        </div>
      )}

      {/* Loading */}

      {loading ? (

        <div className="ndv-empty">

          <i className="bi bi-arrow-repeat" />

          <h3>Loading Documents...</h3>

        </div>

      ) : !user ? (

        <div className="ndv-empty">

          <i className="bi bi-shield-lock" />

          <h3>Login Required</h3>

          <p>
            Sign in using your verified email.
          </p>

          <Link
            to="/intern-login"
            className="ndv-btn"
          >
            Login
          </Link>

        </div>

      ) : applications.length === 0 ? (

        <div className="ndv-empty">

          <i className="bi bi-folder2-open" />

          <h3>
            {error
              ? "Unable to Load Applications"
              : "No Applications Found"}
          </h3>

          <p>
            Submit an internship application
            before uploading documents.
          </p>

          {error ? (
            <button
              type="button"
              className="ndv-btn"
              onClick={() =>
                setRefresh((value) => value + 1)
              }
            >
              Retry
            </button>
          ) : (
            <Link
              to="/apply-now"
              className="ndv-btn"
            >
              Apply Now
            </Link>
          )}

        </div>

      ) : (

        <>

          {/* Application Selection */}

          <section className="ndv-panel">

            <div className="ndv-toolbar">

              <h2>Select Application</h2>

              <button
                type="button"
                className="ndv-btn"
                disabled={Boolean(uploading)}
                onClick={() =>
                  setRefresh((value) => value + 1)
                }
              >
                <i className="bi bi-arrow-clockwise" />
                Refresh
              </button>

            </div>

            <select
              className="ndv-select"
              aria-label="Select internship application"
              value={applicationId}
              disabled={
                Boolean(uploading) ||
                Boolean(pendingRegistration)
              }
              onChange={(event) => {
                setApplicationId(event.target.value);
                setError("");
                setSuccess("");
              }}
            >

              {applications.map((item) => (

                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.reference} — {item.domain}
                </option>

              ))}

            </select>

          </section>

          {/* Statistics */}

          <div className="ndv-stats">

            {statistics.map(
              ([icon, title, value]) => (

                <article
                  className="ndv-stat"
                  key={title}
                >

                  <div className="ndv-icon">
                    <i className={`bi bi-${icon}`} />
                  </div>

                  <p>{title}</p>

                  <h2>{value}</h2>

                </article>

              )
            )}

          </div>

          {/* Upload Documents */}

          <section className="ndv-panel">

            <h2>Required Documents</h2>

            <p className="ndv-description">
              Accepted formats: PDF, JPG, PNG,
              WEBP. Maximum 5 MB per file.
            </p>

            <div className="ndv-grid">

              {requiredDocuments.map((item) => {

                const uploaded =
                  latestDocuments.find(
                    (doc) =>
                      doc.document_type === item.type
                  );

                return (

                  <article
                    className="ndv-card"
                    key={`${applicationId}-${item.type}`}
                  >

                    <div className="ndv-card-header">

                      <div className="ndv-icon">

                        <i
                          className={`bi bi-${item.icon}`}
                        />

                      </div>

                      <span
                        className={
                          `ndv-status ndv-${
                            uploaded
                              ? uploaded.status.toLowerCase()
                              : "missing"
                          }`
                        }
                      >
                        {uploaded?.status ||
                          "Not Uploaded"}
                      </span>

                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    {/* Existing Document */}

                    {uploaded && (

                      <div className="ndv-uploaded">

                        <i className="bi bi-file-earmark-check" />

                        <div>
                          <strong>
                            {uploaded.file_name}
                          </strong>

                          <small>
                            {formatDate(
                              uploaded.uploaded_at
                            )}
                          </small>
                        </div>

                        <button
                          type="button"
                          className="ndv-view-btn"
                          title="View document"
                          aria-label="View uploaded document"
                          onClick={() =>
                            viewDocument(uploaded)
                          }
                        >
                          <i className="bi bi-eye-fill" />
                        </button>

                      </div>

                    )}

                    {/* Upload Form */}

                    <form
                      onSubmit={(event) =>
                        handleUpload(
                          event,
                          item.type
                        )
                      }
                    >

                      <label className="ndv-file-box">

                        <i className="bi bi-cloud-arrow-up" />

                        <strong>Choose Document</strong>

                        <small>Maximum 5 MB</small>

                        <input
                          type="file"
                          name="document"
                          aria-label={`Choose ${item.title}`}
                          accept="application/pdf,image/jpeg,image/png,image/webp"
                          required
                          disabled={
                            Boolean(uploading) ||
                            Boolean(pendingRegistration)
                          }
                        />

                      </label>

                      <button
                        type="submit"
                        className="ndv-btn ndv-full-btn"
                        disabled={
                          Boolean(uploading) ||
                          Boolean(pendingRegistration)
                        }
                      >

                        <i className="bi bi-upload" />

                        {uploading === item.type
                          ? "Uploading..."
                          : uploaded
                          ? "Upload New Version"
                          : "Upload Document"}

                      </button>

                    </form>

                  </article>

                );

              })}

            </div>

          </section>

          {/* Document Upload History */}

          <section className="ndv-panel">

            <h2>Uploaded Documents History</h2>

            {applicationDocuments.length === 0 ? (

              <div className="ndv-empty">

                <i className="bi bi-folder2-open" />

                <h3>No Documents Uploaded</h3>

                <p>
                  Uploaded documents will appear here.
                </p>

              </div>

            ) : (

              <div className="ndv-table-wrap">

                <table className="ndv-table">

                  <thead>
                    <tr>
                      <th>Document Type</th>
                      <th>File Name</th>
                      <th>Uploaded Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {applicationDocuments.map(
                      (item) => (

                        <tr key={item.id}>

                          <td>
                            {item.document_type}
                          </td>

                          <td>
                            {item.file_name}
                          </td>

                          <td>
                            {formatDate(
                              item.uploaded_at
                            )}
                          </td>

                          <td>
                            <span
                              className={
                                `ndv-status ndv-${
                                  item.status.toLowerCase()
                                }`
                              }
                            >
                              {item.status}
                            </span>
                          </td>

                          <td>

                            <button
                              type="button"
                              className="ndv-view-btn"
                              aria-label={`View ${item.file_name}`}
                              onClick={() =>
                                viewDocument(item)
                              }
                            >
                              <i className="bi bi-eye-fill" />
                            </button>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            )}

          </section>

        </>

      )}

    </main>
  );
}