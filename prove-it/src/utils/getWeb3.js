import Web3 from 'web3'

// The local Ganache chain started by `npm run chain` (chain ID 1337 = 0x539).
const LOCAL_CHAIN = {
  chainId: '0x539',
  chainName: 'Prove-it Local (Ganache)',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: ['http://127.0.0.1:8545']
}

// Ask MetaMask to switch to the local chain, adding it first if it's unknown.
function switchToLocalChain(ethereum) {
  return ethereum.request({ method: 'eth_chainId' }).then(current => {
    if (current === LOCAL_CHAIN.chainId) return
    return ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: LOCAL_CHAIN.chainId }]
    }).catch(error => {
      // 4902 = chain not added to MetaMask yet
      if (error.code === 4902 || (error.data && error.data.originalError && error.data.originalError.code === 4902)) {
        return ethereum.request({ method: 'wallet_addEthereumChain', params: [LOCAL_CHAIN] })
      }
      throw new Error('Please switch MetaMask to the "' + LOCAL_CHAIN.chainName +
        '" network (RPC http://127.0.0.1:8545, chain ID 1337).')
    })
  })
}

// Resolves to { web3, account } once the page has loaded.
//
// Uses MetaMask (window.ethereum) when it is installed. Otherwise it falls back
// to the local Ganache node at 127.0.0.1:8545, so the app also works without MetaMask.
let getWeb3 = new Promise(function (resolve, reject) {

  window.addEventListener('load', function () {
    let provider
    let accountsPromise

    if (window.ethereum) {
      // Modern MetaMask: ask the user to connect an account.
      provider = window.ethereum
      accountsPromise = window.ethereum.request({ method: 'eth_requestAccounts' })
        .then(accounts => switchToLocalChain(window.ethereum).then(() => accounts))
      // Reload when the user switches account or network, so all pages refresh.
      window.ethereum.on('accountsChanged', () => window.location.reload())
      window.ethereum.on('chainChanged', () => window.location.reload())
      console.log('getWeb3: MetaMask detected.')
    } else {
      provider = new Web3.providers.HttpProvider('http://127.0.0.1:8545')
      accountsPromise = new Promise((res, rej) =>
        new Web3(provider).eth.getAccounts((err, accs) => (err ? rej(err) : res(accs))))
      console.log('getWeb3: MetaMask not found, using local Ganache at 127.0.0.1:8545.')
    }

    const web3 = new Web3(provider)

    accountsPromise.then(accounts => {
      if (!accounts || accounts.length === 0) {
        throw new Error('No Ethereum account available. Unlock MetaMask and connect this site.')
      }
      const account = accounts[0].toLowerCase()
      web3.eth.defaultAccount = account
      resolve({ web3, account })
    }).catch(error => {
      console.error('getWeb3:', error)
      window.alert('Could not connect to an Ethereum wallet: ' + (error.message || error))
      reject(error)
    })
  })
})

export default getWeb3;
