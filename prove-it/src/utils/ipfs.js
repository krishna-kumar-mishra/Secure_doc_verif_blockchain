var ipfsAPI = require('ipfs-api');

// IPFS settings come from .env (see .env.example). Defaults point at a local
// IPFS node started with `ipfs daemon`, which needs no account.
const host = process.env.REACT_APP_IPFS_HOST || '127.0.0.1';
const port = process.env.REACT_APP_IPFS_PORT || '5001';
const protocol = process.env.REACT_APP_IPFS_PROTOCOL || 'http';

// Gateway used to show files after upload / verification.
export const ipfsGateway = process.env.REACT_APP_IPFS_GATEWAY || 'http://127.0.0.1:8080/ipfs/';

var ipfs = ipfsAPI({ host, port, protocol });

export default ipfs;
