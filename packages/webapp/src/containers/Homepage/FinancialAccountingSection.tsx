// @ts-nocheck
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon, Button, HTMLSelect } from '@blueprintjs/core';

const SUGGESTED_BANKS = [
  { name: 'Capital One', abbr: 'CO', color: '#cc0000' },
  { name: 'Chase', abbr: 'CH', color: '#117ABB' },
  { name: 'Bank of America', abbr: 'BA', color: '#E31837' },
];

const AUTOFILL_OPTIONS = [
  { value: 'bill', label: 'Bill' },
  { value: 'invoice', label: 'Invoice' },
  { value: 'expense', label: 'Expense' },
];

export default function BankAccountsSidebar() {
  const [autofillType, setAutofillType] = useState('bill');

  return (
    <div className="homepage-sidebar-panel">
      {/* Bank Accounts Section */}
      <div className="homepage-bank-accounts">
        <div className="homepage-bank-accounts__header">
          <span className="homepage-bank-accounts__title">BANK ACCOUNTS</span>
          <button className="homepage-bank-accounts__hide">Hide</button>
        </div>

        <div className="homepage-bank-accounts__body">
          <h3 className="homepage-bank-accounts__heading">Link your bank</h3>
          <p className="homepage-bank-accounts__sub">
            See where your money is headed so you can take control of your finances.
          </p>

          <div className="homepage-bank-accounts__list">
            {SUGGESTED_BANKS.map((bank) => (
              <div key={bank.name} className="homepage-bank-accounts__item">
                <span
                  className="homepage-bank-accounts__icon"
                  style={{ backgroundColor: bank.color }}
                >
                  {bank.abbr}
                </span>
                <span className="homepage-bank-accounts__name">{bank.name}</span>
                <Link to="/cashflow-accounts" className="homepage-bank-accounts__add">
                  <Icon icon="plus" size={14} />
                </Link>
              </div>
            ))}
          </div>

          <Link to="/cashflow-accounts" className="homepage-bank-accounts__find-btn">
            Find your bank
          </Link>
        </div>
      </div>

      {/* Upload & Create Section */}
      <div className="homepage-upload-create">
        <div className="homepage-upload-create__header">
          <Icon icon="star" size={14} className="homepage-upload-create__icon" />
          <span className="homepage-upload-create__title">UPLOAD &amp; CREATE</span>
        </div>

        <p className="homepage-upload-create__desc">
          Create a transaction from a doc or image
        </p>

        <div className="homepage-upload-create__autofill-row">
          <span className="homepage-upload-create__autofill-label">Autofill</span>
          <HTMLSelect
            className="homepage-upload-create__autofill-select"
            value={autofillType}
            onChange={(e) => setAutofillType(e.target.value)}
          >
            {AUTOFILL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </HTMLSelect>
        </div>

        <div className="homepage-upload-create__dropzone">
          <Icon icon="upload" size={20} className="homepage-upload-create__dropzone-icon" />
          <span className="homepage-upload-create__dropzone-text">Select a file</span>
          <span className="homepage-upload-create__dropzone-hint">or drag and drop here</span>
          <span className="homepage-upload-create__dropzone-formats">
            Supported formats: .pdf, .jpg, .png
          </span>
        </div>
      </div>
    </div>
  );
}
