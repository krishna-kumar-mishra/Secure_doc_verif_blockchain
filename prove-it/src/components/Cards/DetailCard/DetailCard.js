import React, { Component } from 'react';
import { Card, CardHeader, CardBody, Row, Col, Label } from 'reactstrap';

class DetailCard extends Component {
  state = {
    copiedKey: null
  };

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
  };

  render() {
    const props = this.props;

    return (
      <div id="DetailsCard" className="animated fadeIn flex-row align-items-center">
        <div className="animated fadeIn">
          <Card>
            <CardHeader>
              <strong>File Details</strong>
            </CardHeader>
            <CardBody>
              <Row>
                <Col xs="12" md="3" xl="3">
                  <Label htmlFor="textarea-input">Owner</Label>
                </Col>
                <Col xs="12" md="9" xl="9">
                  <Label>{props.name || '—'}</Label>
                </Col>
              </Row>
              <Row>
                <Col xs="12" md="3" xl="3">
                  <Label htmlFor="textarea-input">Timestamp</Label>
                </Col>
                <Col xs="12" md="9" xl="9">
                  <Label>{props.timestamp || '—'}</Label>
                </Col>
              </Row>
              <Row>
                <Col xs="12" md="3" xl="3">
                  <Label htmlFor="textarea-input">File Tags</Label>
                </Col>
                <Col xs="12" md="9" xl="9">
                  <Label>{props.docTags || '—'}</Label>
                </Col>
              </Row>
              <Row>
                <Col xs="12" md="3" xl="3">
                  <Label htmlFor="textarea-input">Doc Hash</Label>
                </Col>
                <Col xs="12" md="9" xl="9">
                  <div className="sc-detail-copy-row">
                    <Label>{props.docHash || '—'}</Label>
                    {props.docHash && (
                      <button
                        type="button"
                        className="sc-copy-chip"
                        onClick={() => this.handleCopy(props.docHash, 'docHash')}
                        aria-label="Copy Doc Hash"
                      >
                        {this.state.copiedKey === 'docHash' ? 'Copied' : 'Copy'}
                      </button>
                    )}
                  </div>
                </Col>
              </Row>
              <Row>
                <Col xs="12" md="3" xl="3">
                  <Label htmlFor="textarea-input">IPFS Hash</Label>
                </Col>
                <Col xs="12" md="9" xl="9">
                  <div className="sc-detail-copy-row">
                    <Label>{props.ipfsHash || '—'}</Label>
                    {props.ipfsHash && (
                      <button
                        type="button"
                        className="sc-copy-chip"
                        onClick={() => this.handleCopy(props.ipfsHash, 'ipfsHash')}
                        aria-label="Copy IPFS Hash"
                      >
                        {this.state.copiedKey === 'ipfsHash' ? 'Copied' : 'Copy'}
                      </button>
                    )}
                  </div>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }
}

export default DetailCard;
