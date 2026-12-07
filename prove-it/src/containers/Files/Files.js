import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import getWeb3 from '../../utils/getWeb3';
import getContract from '../../utils/getContract';
import { ipfsGateway } from '../../utils/ipfs';
import Prove from '../../../build/contracts/Prove.json';
import Register from '../../../build/contracts/Register.json';

class Files extends Component {

    state = {
        items: [],
        searchQuery: '',
        copiedKey: null
    }

    componentWillMount() {
        // Get network provider and web3 instance.
        // See utils/getWeb3 for more info.

        getWeb3.then(results => {
            console.log("Initializing the contract");
            //Get the current active account
            let publicAddress = results.account;
            // Initiating contracts during component mount
            const proveLogicInstance = getContract(Prove);
            const registerInstance = getContract(Register);
            //set the instance in state object to access then across contract
            this.setState({
                web3: results.web3,
                publicAddress: publicAddress,
                proveLogicInstance: proveLogicInstance,
                registerInstance: registerInstance,
            })
        }).then(() => {
            this.fetchUserProfileDataFromBlockchain();
        }).catch(() => {
            console.log('Error finding web3.')
        })
    }

    fetchUserProfileDataFromBlockchain = () => {
        // Declaring this for later so we can chain functions on powInstance.
        console.log('Files : state: ', this.state)

        // Get accounts.
        this.state.web3.eth.getAccounts((error, accounts) => {
            this.state.registerInstance.deployed().then((instance) => {
                return instance.getCurrentVersion.call({ from: this.state.publicAddress });
            }).then((currentContractAddress) => {
                console.log("register contract Instance  current address : ", currentContractAddress)
                return currentContractAddress;
            }).then((proveLogicAddress) => {
                return this.state.proveLogicInstance.at(proveLogicAddress)
            }).then((instance) => {
                console.log("Inside proveLogic contract instance")
                this.proveLogicInst = instance;
                return this.proveLogicInst.retrieveAllFiles.call({ from: this.state.publicAddress });
            }).then((results) => {
                console.log("proveLogic fetch all files result: ", results);
                // Update state with the result.
                this.setState({ docHashList: results })
                // iterate throught he list and fetch individual document details
                results.map((x, index) => {
                    this.proveLogicInst.retrieveFile.call(x, { from: accounts[0] })
                        .then((result) => {
                            // Convert timestamp from UTC to local
                            var utcSeconds = result[2].valueOf();
                            var d = new Date(0); // The 0 there is the key, which sets the date to the epoch
                            d.setUTCSeconds(utcSeconds);
                            let item = {
                                docHash: result[0],
                                userName: this.state.web3.toUtf8(result[1]),
                                docTimestamp: d.toLocaleString(),
                                ipfsHash: this.state.web3.toAscii(result[3]),
                                docTags: this.state.web3.toAscii(result[4])
                            }
                            let itemsList = this.state.items;
                            itemsList.push(item);
                            this.setState({ items: itemsList })
                            return '';
                        })
                    return '';
                })
            }).catch((error) => {
                console.log("Error Message:", 'error')
                window.alert(error)
            })
        })

    }

    handleSearchChange = (e) => {
        this.setState({ searchQuery: e.target.value });
    }

    handleCopy = (value, key) => {
        if (!value) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(value).then(() => {
                this.setState({ copiedKey: key });
                setTimeout(() => this.setState({ copiedKey: null }), 1800);
            });
        } else {
            const textarea = document.createElement('textarea');
            textarea.value = value;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.setState({ copiedKey: key });
            setTimeout(() => this.setState({ copiedKey: null }), 1800);
        }
    }

    truncateMiddle = (value, startLen, endLen) => {
        if (!value || value.length <= startLen + endLen + 3) {
            return value || '—';
        }
        return `${value.slice(0, startLen)}...${value.slice(-endLen)}`;
    }

    render() {
        const items = this.state.items || [];
        const query = (this.state.searchQuery || '').trim().toLowerCase();

        const filteredItems = items.filter((item) => {
            if (!query) return true;
            const tags = (item.docTags || '').toLowerCase();
            const owner = (item.userName || '').toLowerCase();
            return tags.indexOf(query) !== -1 || owner.indexOf(query) !== -1;
        });

        return (
            <div className="sc-page sc-files-page">
                <div className="sc-files-header">
                    <div>
                        <div className="sc-files-title-row">
                            <h1>Registered Documents</h1>
                            <span className="sc-count-badge">
                                {items.length} {items.length === 1 ? 'File' : 'Files'} On-Chain
                            </span>
                        </div>
                        <p className="sc-files-subtitle">
                            Immutable document proofs anchored to your connected wallet and IPFS.
                        </p>
                    </div>

                    <div className="sc-files-controls">
                        <div className="sc-search-wrap">
                            <svg className="sc-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                type="search"
                                className="sc-search-input"
                                placeholder="Filter by file tag or owner..."
                                aria-label="Filter documents by file tag or owner name"
                                value={this.state.searchQuery}
                                onChange={this.handleSearchChange}
                            />
                        </div>

                        <Link to="/upload" className="sc-btn sc-btn-primary">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Upload Document
                        </Link>
                    </div>
                </div>

                {items.length === 0 ? (
                    <div className="sc-card sc-empty-state">
                        <div className="sc-empty-icon" aria-hidden="true">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                                <line x1="12" y1="18" x2="12" y2="12" />
                                <line x1="9" y1="15" x2="15" y2="15" />
                            </svg>
                        </div>
                        <h2>No documents registered yet</h2>
                        <p>
                            Upload your first document to compute its SHA-256 fingerprint, store it on
                            IPFS, and anchor a tamper-proof record on the blockchain.
                        </p>
                        <Link to="/upload" className="sc-btn sc-btn-primary">
                            Upload a Document
                        </Link>
                    </div>
                ) : filteredItems.length === 0 ? (
                    <div className="sc-card sc-empty-state">
                        <div className="sc-empty-icon" aria-hidden="true">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </div>
                        <h2>No matching documents</h2>
                        <p>
                            No registered files matched &ldquo;{this.state.searchQuery}&rdquo;. Try a different
                            owner name or file tag.
                        </p>
                        <button
                            type="button"
                            className="sc-btn sc-btn-secondary"
                            onClick={() => this.setState({ searchQuery: '' })}
                        >
                            Clear Filter
                        </button>
                    </div>
                ) : (
                    <div className="sc-doc-grid">
                        {filteredItems.map((item, index) => {
                            const docKey = `doc-${index}`;
                            const ipfsKey = `ipfs-${index}`;
                            const cleanIpfs = (item.ipfsHash || '').trim();
                            const ipfsUrl = cleanIpfs ? `${ipfsGateway}${cleanIpfs}` : '';

                            return (
                                <article key={`${item.docHash}-${index}`} className="sc-card sc-doc-card">
                                    <div className="sc-doc-card-top">
                                        <div className="sc-doc-title-group">
                                            <div className="sc-doc-icon" aria-hidden="true">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                    <polyline points="14 2 14 8 20 8" />
                                                </svg>
                                            </div>
                                            <div>
                                                <h2 className="sc-doc-tag">{item.docTags || 'Untitled Document'}</h2>
                                                <div className="sc-doc-meta">
                                                    <span>
                                                        <strong>Owner:</strong> {item.userName || 'Unknown'}
                                                    </span>
                                                    <span aria-hidden="true">·</span>
                                                    <span>{item.docTimestamp}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <span className="sc-status-badge sc-status-verified">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            Verified On-Chain
                                        </span>
                                    </div>

                                    <div className="sc-doc-hashes">
                                        <div className="sc-hash-row">
                                            <span className="sc-hash-label">SHA-256 Hash</span>
                                            <div className="sc-hash-value-wrap">
                                                <code className="sc-mono" title={item.docHash}>
                                                    {this.truncateMiddle(item.docHash, 14, 10)}
                                                </code>
                                                <button
                                                    type="button"
                                                    className="sc-copy-chip"
                                                    onClick={() => this.handleCopy(item.docHash, docKey)}
                                                    aria-label="Copy SHA-256 hash"
                                                >
                                                    {this.state.copiedKey === docKey ? 'Copied' : 'Copy'}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="sc-hash-row">
                                            <span className="sc-hash-label">IPFS CID</span>
                                            <div className="sc-hash-value-wrap">
                                                <code className="sc-mono" title={cleanIpfs}>
                                                    {this.truncateMiddle(cleanIpfs, 14, 10)}
                                                </code>
                                                {cleanIpfs && (
                                                    <button
                                                        type="button"
                                                        className="sc-copy-chip"
                                                        onClick={() => this.handleCopy(cleanIpfs, ipfsKey)}
                                                        aria-label="Copy IPFS CID"
                                                    >
                                                        {this.state.copiedKey === ipfsKey ? 'Copied' : 'Copy'}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {ipfsUrl && (
                                        <div className="sc-doc-actions">
                                            <a
                                                href={ipfsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="sc-btn sc-btn-secondary sc-btn-sm"
                                            >
                                                View on IPFS
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                                    <polyline points="15 3 21 3 21 9" />
                                                    <line x1="10" y1="14" x2="21" y2="3" />
                                                </svg>
                                            </a>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    }
}

export default Files;
