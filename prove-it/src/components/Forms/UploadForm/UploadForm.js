import React, { Component } from 'react';

class UploadForm extends Component {
  state = {
    isDragging: false
  };

  formatBytes = (bytes) => {
    if (!bytes || bytes <= 0) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  handleDragOver = (e) => {
    e.preventDefault();
    if (!this.state.isDragging) {
      this.setState({ isDragging: true });
    }
  };

  handleDragLeave = (e) => {
    e.preventDefault();
    this.setState({ isDragging: false });
  };

  handleDrop = (e) => {
    e.preventDefault();
    this.setState({ isDragging: false });
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0 && this.props.handleImageChange) {
      this.props.handleImageChange({
        preventDefault: () => {},
        target: {
          name: 'fileName',
          files: e.dataTransfer.files
        }
      });
    }
  };

  render() {
    const props = this.props;
    const hasFile = Boolean(props.fileInput);
    const formattedSize = this.formatBytes(props.fileSize);

    return (
      <div className="sc-form-shell">
        <div className="sc-page-heading">
          <div className="sc-heading-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
          </div>
          <h1>Upload Document</h1>
          <p>Hash your file locally, pin it to IPFS, and anchor an immutable record on-chain.</p>
        </div>

        <div className="sc-card sc-form-card">
          <div className="sc-form-card-header">
            <div>
              <h2>Document Information</h2>
              <p>Enter the metadata that will be bound to this cryptographic proof.</p>
            </div>
            <span className="sc-pill-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Secure Upload
            </span>
          </div>

          <form
            id="document-uplaod-form"
            action=""
            method="post"
            encType="multipart/form-data"
            className="sc-form-body"
          >
            <div className="sc-field">
              <label htmlFor="exampleInputName2">
                Document Owner <span className="sc-required" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="exampleInputName2"
                maxLength="32"
                placeholder="Enter your full name"
                name="name"
                onChange={props.handleChange}
                required
              />
              <small className="sc-helper">Recorded as the issuing owner on the smart contract.</small>
            </div>

            <div className="sc-field">
              <label htmlFor="exampleInputName3">
                Document Tags <span className="sc-required" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="exampleInputName3"
                maxLength="32"
                placeholder="e.g. Certificate, Identity, Legal"
                name="docTags"
                onChange={props.handleChange}
                required
              />
              <small className="sc-helper">Short labels to categorize and search this document later.</small>
            </div>

            <div className="sc-field">
              <label htmlFor="document">
                Select Document <span className="sc-required" aria-hidden="true">*</span>
              </label>

              <div
                className={`sc-dropzone ${this.state.isDragging ? 'is-dragging' : ''} ${hasFile ? 'has-file' : ''}`}
                onDragOver={this.handleDragOver}
                onDragLeave={this.handleDragLeave}
                onDrop={this.handleDrop}
              >
                <div className="sc-dropzone-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>

                <h3>Drag and drop your file here</h3>
                <p>Or browse from your computer to compute a SHA-256 fingerprint.</p>

                <input
                  type="file"
                  id="document"
                  name="fileName"
                  onChange={props.handleImageChange}
                  required
                />

                <label htmlFor="document" className="sc-btn sc-btn-primary sc-browse-btn">
                  Browse Files
                </label>

                {hasFile && (
                  <div className="sc-file-chip" role="status">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                    <span className="sc-file-chip-name">{props.fileInput}</span>
                    {formattedSize && (
                      <span className="sc-file-chip-size">{formattedSize}</span>
                    )}
                  </div>
                )}

                <small className="sc-helper">All file types supported. Hashing happens locally in your browser.</small>
              </div>
            </div>

            <div className="sc-security-banner">
              <div className="sc-security-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <div>
                <strong>Blockchain Protected</strong>
                <p>
                  Your document is hashed using SHA-256 before its verification record is
                  submitted to the Ethereum smart contract.
                </p>
              </div>
            </div>
          </form>

          <div className="sc-form-actions">
            <button
              type="button"
              className="sc-btn sc-btn-primary"
              onClick={props.handleSubmit}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              Upload Document
            </button>

            <button
              type="button"
              className="sc-btn sc-btn-secondary"
              onClick={props.handleReset}
            >
              Reset Form
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default UploadForm;
