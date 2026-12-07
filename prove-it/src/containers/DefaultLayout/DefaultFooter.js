import React, { Component } from 'react';

class DefaultFooter extends Component {
  render() {
    return (
      <div className="sc-footer-inner">
        <div className="sc-footer-left">
          <span className="sc-footer-brand">SecureChain</span>
          <span className="sc-footer-sep" aria-hidden="true">·</span>
          <span>Cryptographic Document Verification Protocol</span>
        </div>

        <div className="sc-footer-right">
          <span className="sc-status-dot" aria-hidden="true" />
          <span>Ethereum Smart Contracts &amp; IPFS</span>
        </div>
      </div>
    );
  }
}

export default DefaultFooter;
