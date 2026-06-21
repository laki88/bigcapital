// @ts-nocheck
import { useMemo } from 'react';
import styled from 'styled-components';
import { ContentTabs } from '@/components/ContentTabs/ContentTabs';
import { useAccountTransactionsContext } from './AccountTransactionsProvider';

const AccountContentTabs = styled(ContentTabs)`
  margin: 0 0 0 0;
`;

export function AccountTransactionsFilterTabs() {
  const { filterTab, setFilterTab, bankAccountMetaSummary, currentAccount } =
    useAccountTransactionsContext();

  const handleChange = (value) => {
    setFilterTab(value);
  };

  const uncategorizedCount =
    bankAccountMetaSummary?.totalUncategorizedTransactions || 0;

  const hasUncategorizedTransx = useMemo(
    () =>
      bankAccountMetaSummary?.totalUncategorizedTransactions > 0 ||
      bankAccountMetaSummary?.totalExcludedTransactions > 0 ||
      bankAccountMetaSummary?.totalPendingTransactions > 0,
    [bankAccountMetaSummary],
  );

  return (
    <div className="qb-review-tabs">
      <button
        className={`qb-review-tabs__tab ${filterTab === 'uncategorized' ? 'is-active' : ''}`}
        onClick={() => handleChange('uncategorized')}
      >
        For review
        {uncategorizedCount > 0 && (
          <span className="qb-review-tabs__badge">{uncategorizedCount}</span>
        )}
      </button>

      <button
        className={`qb-review-tabs__tab ${filterTab === 'all' ? 'is-active' : ''}`}
        onClick={() => handleChange('all')}
      >
        Categorized
      </button>

      <button
        className={`qb-review-tabs__tab ${filterTab === 'dashboard' ? 'is-active' : ''}`}
        onClick={() => handleChange('dashboard')}
      >
        Dashboard
      </button>
    </div>
  );
}
