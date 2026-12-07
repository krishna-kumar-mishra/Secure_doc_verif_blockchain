import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class DefaultHeader extends Component {
  state = {
    copied: false
  };

  handleCopyAddress = () => {
    const address = this.props.address;
    if (!address) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(() => {
        this.setState({ copied: true });
        setTimeout(() => this.setState({ copied: false }), 1800);
      });
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = address;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 1800);
    }
  };

  render() {
    const address = this.props.address;
    const shortAddress = address
      ? `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
      : 'Not connected';

    return (
      <div className="sc-header-top">
        <Link to="/" className="sc-brand">
          <div className="sc-brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <div className="sc-brand-text">
            <span className="sc-brand-name">SecureChain</span>
            <span className="sc-brand-sub">Document Verification</span>
          </div>
        </Link>

        <div className="sc-wallet-bar">
          <div className={`sc-wallet-pill ${address ? 'is-connected' : 'is-disconnected'}`}>
            <span className="sc-status-dot" aria-hidden="true" />
            <span className="sc-wallet-label">
              {address ? 'Wallet Connected' : 'Wallet Disconnected'}
            </span>

            {address && (
              <React.Fragment>
                <span className="sc-wallet-divider" aria-hidden="true" />
                <code className="sc-wallet-addr" title={address}>
                  {shortAddress}
                </code>
                <button
                  type="button"
                  className="sc-copy-icon-btn"
                  onClick={this.handleCopyAddress}
                  aria-label="Copy wallet address"
                  title={this.state.copied ? 'Copied!' : 'Copy full address'}
                >
                  {this.state.copied ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
              </React.Fragment>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default DefaultHeader;
