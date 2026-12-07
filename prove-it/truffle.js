// Truffle config. Runs against the local Ganache chain started by `npm run chain`.
// (The old Rinkeby/Ropsten networks were removed: both testnets are shut down,
// and the seed phrase + Infura key that used to be hardcoded here were public.)
module.exports = {
  mocha: {
    useColors: true
  },

  networks: {
    development: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*" // Match any network id
    }
  }
};
