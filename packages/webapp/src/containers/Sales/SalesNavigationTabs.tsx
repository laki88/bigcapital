// @ts-nocheck
import React from 'react';
import { NavLink } from 'react-router-dom';

const SALES_NAV_TABS = [
  { label: 'Invoices', path: '/invoices' },
  { label: 'Estimates', path: '/estimates' },
  { label: 'Receipts', path: '/receipts' },
  { label: 'Credit Notes', path: '/credit-notes' },
  { label: 'Customers', path: '/customers' },
  { label: 'Payments Received', path: '/payments-received' },
];

export function SalesNavigationTabs() {
  return (
    <div className="sales-nav-tabs">
      {SALES_NAV_TABS.map((tab) => (
        <NavLink
          key={tab.path + tab.label}
          to={tab.path}
          exact={tab.path === '/invoices'}
          className="sales-nav-tabs__tab"
          activeClassName="is-active"
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  );
}
