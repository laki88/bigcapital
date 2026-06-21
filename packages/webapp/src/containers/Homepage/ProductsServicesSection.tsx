// @ts-nocheck
import React from 'react';
import { Spinner } from '@blueprintjs/core';
import { FormattedMessage as T } from '@/components';
import { useRequestQuery } from '@/hooks/useQueryRequest';
import { useCustomers } from '@/hooks/query';
import t from '@/hooks/query/types';

function usePayableSummary() {
  return useRequestQuery(
    [t.FINANCIAL_REPORT, t.AP_AGING_SUMMARY, 'dashboard'],
    {
      method: 'get',
      url: '/reports/payable-aging-summary',
      params: {},
    },
    {
      select: (res) => res.data?.total?.total,
    },
  );
}

function useReceivableSummary() {
  return useRequestQuery(
    [t.FINANCIAL_REPORT, t.AR_AGING_SUMMARY, 'dashboard'],
    {
      method: 'get',
      url: '/reports/receivable-aging-summary',
      params: {},
    },
    {
      select: (res) => res.data?.total?.total,
    },
  );
}

function StatCard({ label, value, color, isLoading }) {
  return (
    <div className="homepage-stat-card">
      <div className="homepage-stat-card__label">{label}</div>
      <div className="homepage-stat-card__value" style={{ color }}>
        {isLoading ? <Spinner size={20} /> : value}
      </div>
    </div>
  );
}

export default function SummaryStatsSection() {
  const {
    data: payableTotal,
    isLoading: isPayableLoading,
  } = usePayableSummary();

  const {
    data: receivableTotal,
    isLoading: isReceivableLoading,
  } = useReceivableSummary();

  const {
    data: customersData,
    isLoading: isCustomersLoading,
  } = useCustomers({ pageSize: 1, page: 1 }, {});

  const payableFormatted = payableTotal?.formattedAmount || '$0.00';
  const receivableFormatted = receivableTotal?.formattedAmount || '$0.00';
  const activeCustomers = customersData?.pagination?.total || 0;

  return (
    <div className="homepage-stats">
      <StatCard
        label={<T id={'total_payables'} />}
        value={payableFormatted}
        color="#2563eb"
        isLoading={isPayableLoading}
      />
      <StatCard
        label={<T id={'total_receivables'} />}
        value={receivableFormatted}
        color="#16a34a"
        isLoading={isReceivableLoading}
      />
      <StatCard
        label={<T id={'active_customers'} />}
        value={activeCustomers}
        color="#7c3aed"
        isLoading={isCustomersLoading}
      />
    </div>
  );
}
