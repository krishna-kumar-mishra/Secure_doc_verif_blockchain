import React, { Component } from 'react';
import forge from 'node-forge';
import PreviewCard from '../../components/Cards/PreviewCard/PreviewCard';
import VerificationForm from '../../components/Forms/VerificationForm/VerificationForm';
import getWeb3 from '../../utils/getWeb3';
import Prove from '../../../build/contracts/Prove.json';
import Register from '../../../build/contracts/Register.json';
import getContract from '../../utils/getContract';
import { ipfsGateway } from '../../utils/ipfs';

class Verify extends Component {

    state = {
        storageValue: 0,
        web3: null,
        name: '',
        dateInput: '',
        fileInput: '',
        fileSize: 0,
        imagePreviewUrl: null,
        success: false,
        warning: false,
        info: false,
        copiedKey: null,
        docHash: "0x0000000000000000000000000000000000000000000000000000000000000000",
        contractResponse: {
            docHash: '',
            name: "",
            timestamp: "",
            ipfsHash: '',
            docTags: '',
            isPresent: null
        }
    }

    toggle = () => {
        this.setState({
            info: !this.state.info,
        });
    }

    toggleSuccess = () => {
        this.setState({
            success: !this.state.success,
        });
    }

    toggleWarning = () => {
        this.setState({
            warning: !this.state.warning,
        });
    }

    toggleInfo = (e) => {
        e.preventDefault();
        this.setState({
            info: !this.state.info,
        });
    }

    componentWillMount() {
        // Get network provider and web3 instance.
        // See utils/getWeb3 for more info.

        getWeb3.then(results => {
            const publicAddress = results.account;
            const proveLogicInstance = getContract(Prove);
            const registerInstance = getContract(Register);
            console.log(" Verify componentWillMount  this: ", this);

            this.setState({
                web3: results.web3,
                publicAddress: publicAddress,
                proveLogicInstance: proveLogicInstance,
                registerInstance: registerInstance
            })
        })
            .catch(() => {
                console.log('Error finding web3.')
            })
    }

    handleReset = () => {
        console.log("Inside handleReset ")
        const form = document.getElementById("document-verification-form");
        if (form) form.reset();
        this.setState({
            docHash: '',
            name: '',
            fileInput: '',
            fileSize: 0,
            imagePreviewUrl: '',
            imagePreviewData: null,
            warning: false,
            contractResponse: {
                docHash: '',
                name: "",
                timestamp: "",
                ipfsHash: '',
                docTags: '',
                isPresent: null
            }
        });
        console.log(this.state)
    }

    handleSubmit = (event) => {
        event.preventDefault(); // stop the form from reloading the page
        console.log("Clicked on Submit button ");
        console.log(this.state);
        this.instantiateContract();
    }

    handleImageChange = (event) => {
        event.preventDefault();
        console.log("inside handleImageChange function")
        let name = event.target.name;
        let value = event.target.value;
        if (name !== "fileInput" && value.length !== 0) {
            // convet the text fields in to hex string so that they can be handled as byte arrays in solidity contracts
            this.setState({ [name]: value });
        } else {  // implement generating dochash from fileinput and setting state here
            console.log("inside _handleImageChange ")

            let file = event.target.files[0];
            let reader = new window.FileReader();
            let readerPreview = new window.FileReader();
            console.log("Upload: handle image change: file", file);

            if (file) {
                // Create file buffer array to upload in IPFS
                reader.readAsArrayBuffer(file);
                reader.onloadend = () => {
                    var md = forge.md.sha256.create();
                    md.update(Buffer(reader.result));
                    let docHash = '0x' + md.digest().toHex();
                    console.log("docHash: ", docHash);
                    this.setState({ fileInput: file.name, fileSize: file.size || 0, fileBuffer: Buffer(reader.result), docHash: docHash });
                    console.log('buffer:', this.state.fileBuffer);
                    console.log("docHash: ", docHash);
                }
                // Create file data stream to display in the preview component
                readerPreview.readAsDataURL(file);
                readerPreview.onloadend = () => {
                    this.setState({ imagePreviewData: readerPreview.result })
                    console.log("Upload: image change: state: ", this.state)
                }
                this.setState({ [name]: value });
            }
        }

        console.log(this.state)
    }

    instantiateContract = () => {
        // Get accounts.
        this.state.web3.eth.getAccounts((error, accounts) => {

            if (error) {
                console.error("Instantiating contract error", error);
                window.alert(error)
                return;
            }

            this.state.registerInstance.deployed().then((instance) => {
                return instance.getCurrentVersion.call({ from: this.state.publicAddress });
            }).then((currentContractAddress) => {
                console.log("registerInstance  current address : ", currentContractAddress)
                return currentContractAddress;
            }).then((proveLogicAddress) => {
                this.proveOfLogicInst = this.state.proveLogicInstance.at(proveLogicAddress);
                return this.proveOfLogicInst;
            }).then((proveLogicInstance) => {
                console.log("Inside proveLogic1")
                console.log("docHash", this.state.docHash)
                return this.proveOfLogicInst.retrieveFile.call(this.state.docHash, { from: this.state.publicAddress });
            }).then((result) => {
                console.log("proveLogic download result: ", result);
                if (result[0] !== "0x0000000000000000000000000000000000000000000000000000000000000000") {
                    console.log("result state set")
                    var utcSeconds = result[2].valueOf();
                    var d = new Date(0); // The 0 there is the key, which sets the date to the epoch
                    d.setUTCSeconds(utcSeconds);
                    return this.setState({
                        contractResponse: {
                            hash: result[0],
                            name: this.state.web3.toUtf8(result[1]),
                            timestamp: d.toLocaleString(),
                            ipfsHash: this.state.web3.toAscii(result[3]),
                            docTags: this.state.web3.toAscii(result[4]),
                            isPresent: true
                        },
                        warning: false
                    });
                } else {
                    console.log("result2 = empty")
                    return this.setState({
                        contractResponse: {
                            hash: result[0],
                            name: result[1],
                            timestamp: result[2],
                            ipfsHash: result[3],
                            isPresent: false
                        }, warning: true
                    })
                }
            }).catch((error) => {
                console.log("----------------error---------------")
                console.log(error)
                window.alert(error)
            })
        })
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

    render() {
        let imagePreviewUrl = this.state.docHash;
        let $verificationResult = null;
        let ipfsUrl = null;

        if (imagePreviewUrl !== null && this.state.contractResponse.isPresent === true) {
            const cleanIpfs = (this.state.contractResponse.ipfsHash || '').trim();
            if (cleanIpfs) {
                ipfsUrl = ipfsGateway + cleanIpfs;
            }

            $verificationResult = (
                <div className="sc-result-stack">
                    <div className="sc-card sc-result-card sc-result-verified" role="status">
                        <div className="sc-result-header">
                            <div className="sc-result-icon sc-result-icon-verified" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    <polyline points="9 12 11 14 15 10" />
                                </svg>
                            </div>
                            <div>
                                <span className="sc-status-badge sc-status-verified">On-Chain Match</span>
                                <h3>Authentic &amp; Verified</h3>
                                <p>
                                    This document&apos;s cryptographic fingerprint matches an immutable
                                    blockchain record.
                                </p>
                            </div>
                        </div>

                        <dl className="sc-result-meta">
                            <div className="sc-result-row">
                                <dt>Owner</dt>
                                <dd>{this.state.contractResponse.name || '—'}</dd>
                            </div>
                            <div className="sc-result-row">
                                <dt>Timestamp</dt>
                                <dd>{this.state.contractResponse.timestamp || '—'}</dd>
                            </div>
                            <div className="sc-result-row">
                                <dt>File Tag</dt>
                                <dd>{this.state.contractResponse.docTags || '—'}</dd>
                            </div>
                            <div className="sc-result-row">
                                <dt>SHA-256 Hash</dt>
                                <dd className="sc-result-mono-cell">
                                    <code className="sc-mono">{this.state.contractResponse.hash}</code>
                                    <button
                                        type="button"
                                        className="sc-copy-chip"
                                        onClick={() => this.handleCopy(this.state.contractResponse.hash, 'verify-hash')}
                                    >
                                        {this.state.copiedKey === 'verify-hash' ? 'Copied' : 'Copy'}
                                    </button>
                                </dd>
                            </div>
                            <div className="sc-result-row">
                                <dt>IPFS CID</dt>
                                <dd className="sc-result-mono-cell">
                                    <code className="sc-mono">{cleanIpfs || '—'}</code>
                                    {cleanIpfs && (
                                        <button
                                            type="button"
                                            className="sc-copy-chip"
                                            onClick={() => this.handleCopy(cleanIpfs, 'verify-ipfs')}
                                        >
                                            {this.state.copiedKey === 'verify-ipfs' ? 'Copied' : 'Copy'}
                                        </button>
                                    )}
                                </dd>
                            </div>
                        </dl>

                        {ipfsUrl && (
                            <div className="sc-result-footer">
                                <a
                                    href={ipfsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="sc-btn sc-btn-primary sc-btn-sm"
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
                    </div>

                    {ipfsUrl && (
                        <PreviewCard fileBuffer={ipfsUrl} />
                    )}
                </div>
            );
        } else if (this.state.contractResponse.isPresent === false) {
            $verificationResult = (
                <div className="sc-card sc-result-card sc-result-failed" role="alert">
                    <div className="sc-result-header">
                        <div className="sc-result-icon sc-result-icon-failed" aria-hidden="true">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="15" y1="9" x2="9" y2="15" />
                                <line x1="9" y1="9" x2="15" y2="15" />
                            </svg>
                        </div>
                        <div>
                            <span className="sc-status-badge sc-status-failed">Verification Failed</span>
                            <h3>No Match Found / File Altered</h3>
                            <p>
                                This document or SHA-256 hash does not match any registered record on the
                                blockchain. The file may have been modified or never notarized.
                            </p>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="sc-page">
                <div className="sc-verify-container">
                    <VerificationForm
                        fileInput={this.state.fileInput}
                        fileSize={this.state.fileSize}
                        docHash={this.state.docHash}
                        handleImageChange={this.handleImageChange}
                        handleSubmit={this.handleSubmit}
                        handleReset={this.handleReset} />

                    {$verificationResult}
                </div>
            </div>
        );
    }
}

export default Verify;
