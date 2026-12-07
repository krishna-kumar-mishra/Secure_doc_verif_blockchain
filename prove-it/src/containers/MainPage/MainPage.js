import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class MainPage extends Component {
  state = {};

  render() {
    return (
      <div className="sc-home">
        {/* Hero Section */}
        <section className="sc-hero" aria-labelledby="hero-heading">
          <div className="sc-hero-grid-bg" aria-hidden="true" />
          <div className="sc-hero-content">
            <span className="sc-hero-badge">
              <span className="sc-hero-badge-dot" aria-hidden="true" />
              Decentralized Trust &amp; Integrity
            </span>

            <h1 id="hero-heading" className="sc-hero-title">
              Tamper-Proof Document Verification on the Blockchain
            </h1>

            <p className="sc-hero-subtitle">
              Generate cryptographic SHA-256 fingerprints, anchor files to IPFS, and prove
              document authenticity in seconds—without relying on a central authority.
            </p>

            <div className="sc-hero-actions">
              <Link to="/upload" className="sc-btn sc-btn-primary sc-btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Upload a Document
              </Link>

              <Link to="/verify" className="sc-btn sc-btn-secondary sc-btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
                Verify a File
              </Link>
            </div>
          </div>
        </section>

        {/* Concepts: What is a Blockchain & How Verification Works */}
        <section className="sc-section" aria-labelledby="concepts-heading">
          <div className="sc-section-head">
            <span className="sc-eyebrow">Architecture</span>
            <h2 id="concepts-heading">Built on Verifiable Cryptography</h2>
            <p>
              Understand how decentralized ledgers and deterministic hashing replace blind
              institutional trust with mathematical proof.
            </p>
          </div>

          <div className="sc-two-col">
            <article className="sc-card sc-feature-card">
              <div className="sc-feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="6" height="6" rx="1" />
                  <rect x="16" y="7" width="6" height="6" rx="1" />
                  <rect x="9" y="15" width="6" height="6" rx="1" />
                  <path d="M8 10h8" />
                  <path d="M12 10v5" />
                </svg>
              </div>
              <h3>What is a Blockchain?</h3>
              <p>
                A blockchain is a distributed, append-only ledger maintained across independent
                nodes rather than a single database. Transactions are grouped into cryptographically
                chained blocks—once confirmed, any attempt to alter or backdate a record
                breaks the chain and is immediately rejected by the network.
              </p>
            </article>

            <article className="sc-card sc-feature-card">
              <div className="sc-feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <path d="M9 15l2 2 4-4" />
                </svg>
              </div>
              <h3>How Document Verification Works</h3>
              <p>
                Rather than writing heavy files onto the chain, SecureChain computes a unique
                256-bit SHA-256 fingerprint locally in your browser and stores that digest,
                IPFS content address, owner metadata, and timestamp in a smart contract.
                Modifying even a single byte changes the hash completely, exposing tampering instantly.
              </p>
            </article>
          </div>
        </section>

        {/* Connected 4-Step Horizontal Stepper */}
        <section className="sc-section" aria-labelledby="workflow-heading">
          <div className="sc-section-head">
            <span className="sc-eyebrow">Workflow</span>
            <h2 id="workflow-heading">Four Steps to Permanent Proof</h2>
            <p>
              From local fingerprinting to independent audit in a single, seamless flow.
            </p>
          </div>

          <ol className="sc-stepper">
            <li className="sc-step">
              <div className="sc-step-top">
                <span className="sc-step-badge">01</span>
                <span className="sc-step-connector" aria-hidden="true" />
              </div>
              <h3>Generate SHA-256 Hash</h3>
              <p>
                Your browser hashes the document locally into a deterministic 256-bit
                cryptographic fingerprint.
              </p>
            </li>

            <li className="sc-step">
              <div className="sc-step-top">
                <span className="sc-step-badge">02</span>
                <span className="sc-step-connector" aria-hidden="true" />
              </div>
              <h3>Anchor via IPFS</h3>
              <p>
                The file is pinned to IPFS and addressed by its content identifier (CID)
                for resilient decentralized retrieval.
              </p>
            </li>

            <li className="sc-step">
              <div className="sc-step-top">
                <span className="sc-step-badge">03</span>
                <span className="sc-step-connector" aria-hidden="true" />
              </div>
              <h3>Commit to Smart Contract</h3>
              <p>
                Your wallet signs an on-chain transaction recording the hash, owner, tags,
                IPFS CID, and block timestamp.
              </p>
            </li>

            <li className="sc-step">
              <div className="sc-step-top">
                <span className="sc-step-badge">04</span>
              </div>
              <h3>Verify Anytime</h3>
              <p>
                Upload any copy or paste a <code>0x...</code> hash on the Verify page to
                confirm authenticity in real time.
              </p>
            </li>
          </ol>
        </section>

        {/* Why SecureChain Trust Strip */}
        <section className="sc-section sc-trust-strip" aria-labelledby="trust-heading">
          <div className="sc-section-head">
            <span className="sc-eyebrow">Why SecureChain?</span>
            <h2 id="trust-heading">Designed for High-Integrity Verification</h2>
          </div>

          <div className="sc-three-col">
            <article className="sc-trust-card">
              <div className="sc-trust-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3>Zero-Knowledge Privacy</h3>
              <p>
                Files are hashed locally in your browser; sensitive contents stay under your
                control.
              </p>
            </article>

            <article className="sc-trust-card">
              <div className="sc-trust-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3>Immutable Timestamping</h3>
              <p>
                Permanent on-chain proof of when a document was registered.
              </p>
            </article>

            <article className="sc-trust-card">
              <div className="sc-trust-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <h3>Instant Public Audit</h3>
              <p>
                Anyone with the file or hash can verify authenticity independently.
              </p>
            </article>
          </div>
        </section>
      </div>
    );
  }
}

export default MainPage;
