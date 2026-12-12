
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import WorkspaceLayout from "./WorkspaceLayout";
import { initialProfile, useDemoStorage } from "./WorkspaceData";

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
    description: "Completion letter provided by the organization.",
    status: "Pending",
  },
];

function Certificates() {
  const [profile] = useDemoStorage("iap-profile", initialProfile);
  const [preview, setPreview] = useState(null);

  return (

    <WorkspaceLayout

      title="Certificates"
      description="View your internship certificates and completion documents."
    >

        <div className="iw-two-grid">

        {documents.map((document) => (
          <div className="iw-card" key={document.title}>

            <div className="iw-square-icon">
              <i className={`bi bi-${document.icon}`}></i>
            </div>

                <h2>{document.title}</h2>

                <p>{document.description}</p>

            <span className="iw-badge">
              {document.status}
            </span>

            <div className="iw-actions">

              <button
                className="iw-btn"
                onClick={() => setPreview(document)}
              >
                <i className="bi bi-eye"></i>
                Preview
              </button>

              <button className="iw-btn" disabled>
                <i className="bi bi-download"></i>
                Download
              </button>

                </div>

              </div>

            );

          })}

        </div>

      {preview && (
        <div className="iw-card">

          <div className="iw-toolbar">
            <h2>Document Preview</h2>

            <button
              className="iw-delete"
              onClick={() => setPreview(null)}
              aria-label="Close document preview"
            >
              <i className="bi bi-x-lg"></i>
            </button>

          </div>

          <div className="iw-certificate">

            <span className="iw-badge">SAMPLE — NOT ISSUED</span>

            <i className="bi bi-award-fill"></i>

            <h1>IAPES</h1>
            <h2>{preview.title}</h2>

            <p>Proposed recipient</p>

            <h1>{profile.name}</h1>

            <p>{profile.domain}</p>

            <p>
              This is a sample document layout.
              Internship completion has not been certified.
            </p>

            </div>

        </div>
      )}

      <div className="iw-card">

        <h2>
          <i className="bi bi-info-circle"></i>
          {" "}Certificate Information

        </h2>

        <p>
          Certificates and completion letters will be available
          after the administrator verifies internship completion.
        </p>

      </div>

    </WorkspaceLayout>

  );

}

export default Certificates;