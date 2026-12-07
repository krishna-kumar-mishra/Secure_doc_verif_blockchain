import React, { Component } from 'react';

class VerificationForm extends Component {
  state = {
    isDragging: false,
    mode: 'file'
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
      const file = e.dataTransfer.files[0];
      this.props.handleImageChange({
        preventDefault: () => {},
        target: {
          name: 'fileInput',
          value: file ? file.name : '',
          files: e.dataTransfer.files
        }
      });
    }
  };

  render() {
    const props = this.props;
    const hasFile = Boolean(props.fileInput);
    const formattedSize = this.formatBytes(props.fileSize);
    const isZeroHash = props.docHash === '0x0000000000000000000000000000000000000000000000000000000000000000';
    const displayHash = isZeroHash ? '' : (props.docHash || '');

    return (
      <div className="sc-form-shell">
        <div className="sc-page-heading">
          <div className="sc-heading-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <h1>Verify Document Authenticity</h1>
          <p>
            Upload a file or paste a SHA-256 hash to check if it matches an immutable record on
            the blockchain.
          </p>
        </div>

        <div className="sc-card sc-form-card">
          <div className="sc-form-card-header">
            <div>
              <h2>Verification Check</h2>
              <p>Choose to compute a hash from a file or enter a 0x... digest directly.</p>
            </div>

            <div className="sc-mode-toggle" role="tablist" aria-label="Verification input method">
              <button
                type="button"
                role="tab"
                aria-selected={this.state.mode === 'file'}
                className={`sc-mode-btn ${this.state.mode === 'file' ? 'is-active' : ''}`}
                onClick={() => this.setState({ mode: 'file' })}
              >
                Upload File
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={this.state.mode === 'hash'}
                className={`sc-mode-btn ${this.state.mode === 'hash' ? 'is-active' : ''}`}
                onClick={() => this.setState({ mode: 'hash' })}
              >
                Paste Hash
              </button>
            </div>
          </div>

          <form
            id="document-verification-form"
            action=""
            method="post"
            encType="multipart/form-data"
            className="sc-form-body"
            onSubmit={props.handleSubmit}
          >
            {this.state.mode === 'file' ? (
              <div className="sc-field">
                <label htmlFor="fileInput">Select File to Verify</label>
                <div
                  className={`sc-dropzone ${this.state.isDragging ? 'is-dragging' : ''} ${hasFile ? 'has-file' : ''}`}
                  onDragOver={this.handleDragOver}
                  onDragLeave={this.handleDragLeave}
                  onDrop={this.handleDrop}
                >
                  <div className="sc-dropzone-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <path d="M9 15l2 2 4-4" />
                    </svg>
                  </div>

                  <h3>Drag and drop the file to verify</h3>
                  <p>We compute its SHA-256 fingerprint locally without uploading the file.</p>

                  <input
                    type="file"
                    id="fileInput"
                    name="fileInput"
                    onChange={(e) => props.handleImageChange && props.handleImageChange(e)}
                  />

                  <label htmlFor="fileInput" className="sc-btn sc-btn-primary sc-browse-btn">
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

                  {displayHash && (
                    <div className="sc-computed-hash">
                      <span>Computed SHA-256:</span>
                      <code className="sc-mono">{displayHash}</code>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="sc-field">
                <label htmlFor="exampleInputName2">Document SHA-256 Hash</label>
                <input
                  type="text"
                  id="exampleInputName2"
                  className="sc-mono-input"
                  maxLength="100"
                  name="docHash"
                  placeholder="0x..."
                  defaultValue={displayHash}
                  onChange={(e) => props.handleImageChange && props.handleImageChange(e)}
                  required
                />
                <small className="sc-helper">
                  Paste the full 0x-prefixed SHA-256 hash (up to 100 characters) to query the smart contract.
                </small>
              </div>
            )}
          </form>

          <div className="sc-form-actions">
            <button
              type="button"
              className="sc-btn sc-btn-primary"
              onClick={props.handleSubmit}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              Verify Document
            </button>

            <button
              type="button"
              className="sc-btn sc-btn-secondary"
              onClick={props.handleReset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default VerificationForm;
