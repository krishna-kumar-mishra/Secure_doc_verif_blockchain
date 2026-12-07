# Prove-it Dapp

## Overview
Ethereum prove-it dapp. The frontend is developed using ReactJS while the smart contracts are developed using Solidity.

Prove-it allows users to prove the existence and integrity of some data such as files, images or videos. 

The data is stored in a decentralized storage system called IPFS (InterPlanetary File System). The hash of the file as well as the description tags are stored in the smart contract which is later referenced in order to verify the authenticity of the data.

### User Stories:

#### Retrieving uploaded files
User logs in to the webapp.
The dapp identifies the user's ethereum address.
User clicks the 'Files' tab.
The dapp displays the files previously uploaded with detailed information.

#### Uploading files
User logs in to the webapp.
The dapp identifies the user's ethereum address.
User can upload a file and add descriptive tags of the data. 
The file is stored on IPFS and the hash of the file is stored in a smart contract.

#### Verifying files
User logs in to the webapp.
The dapp identifies the user's ethereum address.
User can verify a file either with its hash or by uploading the file. 
The file details are displayed if the file exists on the blockchain. 


A user logs into the web app. 
The app reads the user’s address and shows all of the data that they have previously uploaded.
The user can upload some data (pictures/video) to the app, as well as add a list of tags indicating the contents of the data.
Users can retrieve necessary reference data about their uploaded items to allow other people to verify the data authenticity.
Users can privide a prove of a document by storing its hash in the blockchain. 

### Important Note
Files uploaded are stored in IPFS. Do not upload sensitive personal information. 

## Getting Started (local, no accounts needed)

Everything runs on your own computer: a local Ethereum chain (Ganache), a local
IPFS node, and the React app. You don't need real ETH or any online accounts.

### Requirements

| Tool | Install |
|---|---|
| Node 10 (via nvm) | `nvm install 10 && nvm use` (reads `.nvmrc`) |
| IPFS (Kubo) | `brew install ipfs`, or the desktop app from https://docs.ipfs.tech/install/ |
| MetaMask (optional) | Browser extension from https://metamask.io. Without it the app signs with Ganache's first account. |

Truffle 4.1.14 and Ganache CLI are installed locally by `npm install`, so you don't need global installs.

> Apple Silicon: Node 10 runs as x64 under Rosetta, so also run `brew install git`
> (macOS's built-in git can't be launched from it).

### One-time setup

```
nvm use                 # Node 10
npm install
ipfs init               # first time only
ipfs config --json API.HTTPHeaders.Access-Control-Allow-Origin '["http://localhost:3000"]'
ipfs config --json API.HTTPHeaders.Access-Control-Allow-Methods '["PUT","POST","GET"]'
```

### Run it (3 terminals)

```
# Terminal 1: local blockchain (data is kept in .ganache-db)
npm run chain

# Terminal 2: IPFS node
ipfs daemon

# Terminal 3: deploy contracts (first time, or after deleting .ganache-db), then start the app
npm run deploy
npm start               # http://localhost:3000
```

### MetaMask (optional)

1. Add a network: RPC URL `http://127.0.0.1:8545`, Chain ID `1337`, Currency `ETH`.
2. Import account: Ganache prints 10 private keys when it starts. Import the first one
   (`0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d`, a public test key, so never use it on a real network).
3. If you wipe `.ganache-db`, reset MetaMask's account (Settings → Advanced → Clear activity tab data) to avoid nonce errors.

### How it works

1. **Upload**: the browser computes the file's SHA-256 hash, stores the file on IPFS, and
   records `(hash, name, IPFS id, tags, timestamp, owner)` on-chain via `Prove.uploadFile`.
2. **Verify**: anyone uploads a file (or pastes its hash). If the SHA-256 matches a record
   on-chain, the document is authentic and unchanged, and the owner and registration time are shown.
3. **Files**: lists every document registered by the connected account.

## Running the tests

```
npm run chain           # in another terminal
npm run test:contracts
```

## Troubleshooting

* **`xcrun: unable to load libxcrun ... need 'x86_64'`** during `npm install` on Apple Silicon:
  the x64 Node 10 can't launch macOS's built-in git. Install a native git with `brew install git`, then rerun `npm install`.
* **Upload fails with a network error**: `ipfs daemon` isn't running, or the CORS commands above weren't run.
* **"Could not connect to an Ethereum wallet"**: Ganache isn't running, or MetaMask is on the wrong network.
* **Contract not deployed to detected network**: run `npm run deploy`.

## Built With

* [Solidity](https://reactjs.org/docs/getting-started.html) - Smart Contract Language
* [ReactJS](https://reactjs.org/docs/getting-started.html) - Frontend web framework 
* [IPFS](https://reactjs.org/docs/getting-started.html) - Decentralised Storage
* [Metamask](https://reactjs.org/docs/getting-started.html) - Browser Extension
* [coreui](https://coreui.io/v1/docs/getting-started/introduction/#reactjs) - Frontend Components
* [npm](https://www.npmjs.com/) - Package Management


## License

prove-it is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details

