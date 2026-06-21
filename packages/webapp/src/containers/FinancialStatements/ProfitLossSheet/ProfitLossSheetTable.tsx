// @ts-nocheck
import React, { useCallback } from 'react';
import styled from 'styled-components';
import { useHistory } from 'react-router-dom';

import { TableStyle } from '@/constants';
import {
  ReportDataTable,
  FinancialSheet,
  FormattedMessage as T,
} from '@/components';

import { useProfitLossSheetColumns } from './hooks';
import { useProfitLossSheetContext } from './ProfitLossProvider';
import { tableRowTypesToClassnames, defaultExpanderReducer } from '@/utils';

export default function ProfitLossSheetTable({
  // #ownProps
  companyName,
}) {
  const history = useHistory();

  // Profit/Loss sheet context.
  const {
    profitLossSheet: { table, query },
    httpQuery,
  } = useProfitLossSheetContext();

  // Retrieves the profit/loss table columns.
  const columns = useProfitLossSheetColumns();

  // Retrieve default expanded rows of balance sheet.
  const expandedRows = React.useMemo(
    () => defaultExpanderReducer(table?.rows || [], 3),
    [table],
  );

  // Navigate to account transactions detail page when clicking an ACCOUNT row.
  const handleCellClick = useCallback(
    (cell) => {
      const row = cell.row.original;
      if (row.row_types?.includes('ACCOUNT') && row.id) {
        const backQuery = new URLSearchParams(httpQuery).toString();
        history.push(
          `/financial-reports/profit-loss-sheet/transactions/${row.id}?backQuery=${encodeURIComponent(backQuery)}`,
        );
      }
    },
    [history, httpQuery],
  );

  return (
    <FinancialSheet
      companyName={companyName}
      sheetType={<T id={'profit_loss_sheet'} />}
      fromDate={query.from_date}
      toDate={query.to_date}
      basis={query.basis}
    >
      <ProfitLossDataTable
        columns={columns}
        data={table.rows}
        noInitialFetch={true}
        expanded={expandedRows}
        rowClassNames={tableRowTypesToClassnames}
        expandable={true}
        expandToggleColumn={1}
        sticky={true}
        styleName={TableStyle.Constrant}
        onCellClick={handleCellClick}
      />
    </FinancialSheet>
  );
}

const ProfitLossDataTable = styled(ReportDataTable)`
  --color-table-text-color: #252a31;
  --color-table-total-text-color: #000;

  .bp4-dark & {
    --color-table-text-color: var(--color-light-gray1);
    --color-table-total-text-color: var(--color-light-gray4);
  }
  .table {
    .tbody .tr {
      .td {
        border-bottom-width: 0;
        padding-top: 0.32rem;
        padding-bottom: 0.32rem;
        color: var(--color-table-text-color);
      }
      &.is-expanded {
        .td:not(.name) .cell-inner {
          opacity: 0;
        }
      }
      &.row_type--ACCOUNT {
        cursor: pointer;

        .td.name {
          color: #0052cc;
        }
        &:hover .td {
          background: #f8f9fc;
        }
      }
      &.row_type--TOTAL {
        .td {
          font-weight: 500;
          border-top-width: 1px;
          border-top-style: solid;
          color: var(--color-table-total-text-color);
        }
      }
      &:last-of-type .td {
        border-bottom-width: 3px;
        border-bottom-style: double;
      }
    }
  }
`;
