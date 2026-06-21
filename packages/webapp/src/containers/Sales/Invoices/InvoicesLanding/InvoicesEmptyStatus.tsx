// @ts-nocheck
import React from 'react';
import { useHistory } from 'react-router-dom';
import { Can, FormattedMessage as T } from '@/components';
import { SaleInvoiceAction, AbilitySubject } from '@/constants/abilityOption';

export default function EstimatesEmptyStatus() {
  const history = useHistory();

  return (
    <div className="invoices-promo-banner">
      <div className="invoices-promo-banner__content">
        <h2 className="invoices-promo-banner__heading">
          Streamline invoicing with Bigcapital
        </h2>

        <ul className="invoices-promo-banner__bullets">
          <li>
            <span className="invoices-promo-banner__dot" />
            <div>
              <strong>Create instantly payable invoices</strong>
              <p>Send customers an invoice they can pay online right away, and get paid up to 4x faster</p>
            </div>
          </li>
          <li>
            <span className="invoices-promo-banner__dot" />
            <div>
              <strong>Give customers flexible payment options</strong>
              <p>Get paid by multiple payment methods including bank transfers and cards</p>
            </div>
          </li>
          <li>
            <span className="invoices-promo-banner__dot" />
            <div>
              <strong>Keep more of what you make</strong>
              <p>Track outstanding invoices and manage your cash flow effectively</p>
            </div>
          </li>
        </ul>

        <div className="invoices-promo-banner__actions">
          <Can I={SaleInvoiceAction.Create} a={AbilitySubject.Invoice}>
            <button
              className="invoices-promo-banner__btn-primary"
              onClick={() => history.push('/invoices/new')}
            >
              Create invoice
            </button>
          </Can>
          <button className="invoices-promo-banner__btn-secondary">
            Learn more
          </button>
        </div>
      </div>

      <div className="invoices-promo-banner__illustration">
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="90" cy="90" r="70" fill="#e8f5e9" />
          <rect x="55" y="50" width="70" height="90" rx="6" fill="#fff" stroke="#2CA01C" strokeWidth="2"/>
          <line x1="65" y1="70" x2="115" y2="70" stroke="#e0e0e0" strokeWidth="2"/>
          <line x1="65" y1="82" x2="115" y2="82" stroke="#e0e0e0" strokeWidth="2"/>
          <line x1="65" y1="94" x2="95" y2="94" stroke="#e0e0e0" strokeWidth="2"/>
          <rect x="65" y="112" width="50" height="14" rx="3" fill="#2CA01C"/>
          <text x="90" y="122" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600">INVOICE</text>
        </svg>
      </div>
    </div>
  );
}
