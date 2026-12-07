import React, { Component } from 'react';
import {
  BrowserRouter as Router,
  Route,
  NavLink
} from 'react-router-dom';

import DefaultHeader from './DefaultHeader';
import DefaultFooter from './DefaultFooter';

import Upload from '../Upload/Upload';
import Verify from '../Verify/Verify';
import Files from '../Files/Files';
import MainPage from '../MainPage/MainPage';

import getWeb3 from '../../utils/getWeb3';

class DefaultLayout extends Component {
  state = {
    web3: null,
    address: null
  };

  componentDidMount() {
    getWeb3
      .then(results => {
        this.setState({
          web3: results.web3,
          address: results.account
        });
      })
      .catch(error => {
        console.log('Error finding web3.', error);
      });
  }

  render() {
    return (
      <Router>
        <div className="app sc-app">
          <header className="sc-navbar">
            <div className="sc-navbar-inner">
              <DefaultHeader address={this.state.address} />

              <nav className="sc-nav-links" aria-label="Primary navigation">
                <NavLink exact className="sc-nav-link" activeClassName="is-active" to="/">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  <span>Home</span>
                </NavLink>

                <NavLink className="sc-nav-link" activeClassName="is-active" to="/files">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  <span>My Files</span>
                </NavLink>

                <NavLink className="sc-nav-link" activeClassName="is-active" to="/upload">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>Upload</span>
                </NavLink>

                <NavLink className="sc-nav-link" activeClassName="is-active" to="/verify">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                  <span>Verify</span>
                </NavLink>
              </nav>
            </div>
          </header>

          <div className="sc-app-body">
            <main className="sc-main">
              <Route exact path="/" component={MainPage} />
              <Route exact path="/files" component={Files} />
              <Route exact path="/upload" component={Upload} />
              <Route exact path="/verify" component={Verify} />
            </main>
          </div>

          <footer className="sc-footer-wrap">
            <DefaultFooter />
          </footer>
        </div>
      </Router>
    );
  }
}

export default DefaultLayout;
