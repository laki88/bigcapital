// @ts-nocheck
import React, { useMemo } from 'react';
import intl from 'react-intl-universal';
import styled from 'styled-components';
import { useParams, useHistory, useLocation } from 'react-router-dom';
import { Button, Intent, NonIdealState, Spinner } from '@blueprintjs/core';

import { DashboardPageContent } from '@/components';
import { DataTable, TableFastCell } from '@/components';
import { useAccount, useAccountTransactions } from '@/hooks/query';
import { withDrawerActions } from '@/containers/Drawer/withDrawerActions';
import { DRAWERS } from '@/constants/drawers';
import { compose } from '@/utils';

/**
 * Opens the appropriate detail drawer for a given transaction type.
 */
const openTransactionDrawer = (transactionType, transactionId, openDrawer) => {
  switch (transactionType) {
    case 'SaleInvoice':
      return openDrawer(DRAWERS.INVOICE_DETAILS, { invoiceId: transactionId });
    case 'SaleReceipt':
      return openDrawer(DRAWERS.RECEIPT_DETAILS, { receiptId: transactionId });
    case 'SaleEstimate':
      return openDrawer(DRAWERS.ESTIMATE_DETAILS, { estimateId: transactionId });
    case 'Bill':
      return openDrawer(DRAWERS.BILL_DETAILS, { billId: transactionId });
    case 'Expense':
      return openDrawer(DRAWERS.EXPENSE_DETAILS, { expenseId: transactionId });
    case 'PaymentReceive':
      return openDrawer(DRAWERS.PAYMENT_RECEIVED_DETAILS, { paymentReceiveId: transactionId });
    case 'BillPayment':
      return openDrawer(DRAWERS.PAYMENT_MADE_DETAILS, { paymentMadeId: transactionId });
    case 'Journal':
    case 'ManualJournal':
      return openDrawer(DRAWERS.JOURNAL_DETAILS, { manualJournalId: transactionId });
    case 'CreditNote':
      return openDrawer(DRAWERS.CREDIT_NOTE_DETAILS, { creditNoteId: transactionId });
    case 'VendorCredit':
      return openDrawer(DRAWERS.VENDOR_CREDIT_DETAILS, { vendorCreditId: transactionId });
    case 'InventoryAdjustment':
      return openDrawer(DRAWERS.INVENTORY_ADJUSTMENT_DETAILS, { inventoryId: transactionId });
    default:
      return null;
  }
};

/**
 * Columns definition for the account transactions table.
 */
function useTransactionColumns() {
  return useMemo(
    () => [
      {
        Header: intl.get('date'),
        accessor: 'formatted_date',
        width: 120,
        disableSortBy: true,
      },
      {
        Header: intl.get('transaction_type'),
        accessor: 'transaction_type_formatted',
        width: 160,
        disableSortBy: true,
      },
      {
        Header: intl.get('credit'),
        accessor: 'formatted_credit',
        width: 130,
        disableSortBy: true,
        align: 'right',
      },
      {
        Header: intl.get('debit'),
        accessor: 'formatted_debit',
        width: 130,
        disableSortBy: true,
        align: 'right',
      },
    ],
    [],
  );
}

/**
 * Profit/Loss account transactions drill-down page.
 */
function ProfitLossAccountTransactions({ openDrawer }) {
  const { accountId } = useParams();
  const history = useHistory();
  const location = useLocation();

  const { data: account, isLoading: isAccountLoading } = useAccount(accountId, {
    enabled: !!accountId,
  });

  const { data: transactions, isLoading: isTransactionsLoading } =
    useAccountTransactions(accountId, { enabled: !!accountId });

  const columns = useTransactionColumns();
  const isLoading = isAccountLoading || isTransactionsLoading;

  const handleBackClick = () => {
    const searchParams = new URLSearchParams(location.search);
    const backQuery = searchParams.get('backQuery');
    history.push(
      `/financial-reports/profit-loss-sheet${backQuery ? `?${backQuery}` : ''}`,
    );
  };

  const handleCellClick = (cell) => {
    const row = cell.row.original;
    if (row.transaction_type && row.transaction_id) {
      openTransactionDrawer(row.transaction_type, row.transaction_id, openDrawer);
    }
  };

  if (isLoading) {
    return (
      <DashboardPageContent>
        <PageWrapper>
          <Spinner size={40} />
        </PageWrapper>
      </DashboardPageContent>
    );
  }

  return (
    <DashboardPageContent>
      <PageWrapper>
        <PageHeader>
          <Button
            icon="arrow-left"
            minimal
            onClick={handleBackClick}
          >
            {intl.get('profit_loss_sheet')}
          </Button>
          <AccountName>
            {account?.name || intl.get('account_transactions')}
          </AccountName>
        </PageHeader>

        {transactions?.length > 0 ? (
          <TransactionsDataTable
            columns={columns}
            data={transactions}
            noInitialFetch
            sticky
            TableCellRenderer={TableFastCell}
            onCellClick={handleCellClick}
          />
        ) : (
          <NonIdealState
            icon="search"
            title={intl.get('no_results_found')}
          />
        )}
      </PageWrapper>
    </DashboardPageContent>
  );
}

export default compose(withDrawerActions)(ProfitLossAccountTransactions);

const PageWrapper = styled.div`
  padding: 24px 36px;
  max-width: 1000px;
`;

const PageHeader = styled.div`
  margin-bottom: 20px;
`;

const AccountName = styled.h2`
  margin: 8px 0 0;
  font-size: 20px;
  font-weight: 600;
`;

const TransactionsDataTable = styled(DataTable)`
  .table {
    .thead .tr .th {
      background: #f5f6fa;
      padding: 10px 14px;
      font-size: 13px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .tbody .tr {
      cursor: pointer;

      &:hover .td {
        background: #f8f9fc;
      }
      .td {
        padding: 8px 14px;
        border-bottom: 1px solid #eee;
      }
    }
  }
`;
