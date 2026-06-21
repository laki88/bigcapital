// @ts-nocheck
import React from 'react';
import WorkflowSections from './AccountsPayableSection';
import SidebarSection from './FinancialAccountingSection';
import SummaryStatsSection from './ProductsServicesSection';
import '@/style/pages/HomePage/HomePage.scss';

function HomepageContent({ organization }) {
  return (
    <div className="homepage">
      <div className="homepage__header">
        <h1 className="homepage__org-name">{organization?.name}</h1>
        <p className="homepage__subtitle">Custom Dashboard</p>
      </div>

      <div className="homepage__body">
        <div className="homepage__main">
          <WorkflowSections />
        </div>
        <div className="homepage__aside">
          <SidebarSection />
        </div>
      </div>

      <div className="homepage__footer">
        <SummaryStatsSection />
      </div>
    </div>
  );
}

export default HomepageContent;
