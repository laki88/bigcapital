import React, { useCallback, useEffect, ComponentType } from 'react';
import intl from 'react-intl-universal';
import { MenuItem } from '@blueprintjs/core';
import { ItemRenderer, ItemPredicate } from '@blueprintjs/select';
import { DialogsName } from '@/constants/dialogs';
import { ACCOUNT_TYPES } from '@/constants/accountTypes';
import { FSuggest, Suggest, FormattedMessage as T } from '@/components';
import { withDialogActions } from '@/containers/Dialog/withDialogActions';
import { AccountDialogAction } from '@/containers/Dialogs/AccountDialog/utils';
import { usePreprocessingAccounts } from './_hooks';

// Module-level store for pending account creation.
// Persists across component remounts (e.g. when the table re-renders after
// the accounts list refreshes). Stores the name and the filterByRootTypes
// so only instances with matching filters pick up the result.
let _pendingCreate: { name: string; filterByRootTypes: string[] } | null = null;

// Account interface
interface Account {
  id: number;
  name: string;
  code: string;
  account_level?: number;
  account_type?: string;
  account_parent_type?: string;
  account_root_type?: string;
  account_normal?: string;
}

// Types for renderers and predicates
type AccountItemRenderer = ItemRenderer<Account>;
type AccountItemPredicate = ItemPredicate<Account>;

// Create new account renderer.
const createNewItemRenderer = (
  query: string,
  active: boolean,
  handleClick: (event: React.MouseEvent<HTMLElement>) => void,
): React.ReactElement => {
  return (
    <MenuItem
      icon="add"
      text={intl.get('list.create', { value: `"${query}"` })}
      active={active}
      onClick={handleClick}
    />
  );
};

// Create new item from the given query string.
const createNewItemFromQuery = (name: string): Partial<Account> => {
  return { name };
};

// Filters accounts items.
const filterAccountsPredicater: AccountItemPredicate = (
  query: string,
  account: Account,
  _index?: number,
  exactMatch?: boolean,
): boolean => {
  const normalizedTitle = account.name.toLowerCase();
  const normalizedQuery = query.toLowerCase();

  if (exactMatch) {
    return normalizedTitle === normalizedQuery;
  } else {
    return `${account.code} ${normalizedTitle}`.indexOf(normalizedQuery) >= 0;
  }
};

// Account item renderer for Suggest (non-Formik)
const accountItemRenderer: AccountItemRenderer = (
  item: Account,
  { handleClick, modifiers },
): React.ReactElement | null => {
  if (!modifiers.matchesPredicate) {
    return null;
  }
  return (
    <MenuItem
      active={modifiers.active}
      disabled={modifiers.disabled}
      label={item.code}
      key={item.id}
      text={item.name}
      onClick={handleClick}
    />
  );
};

// Input value renderer for Suggest (non-Formik)
const inputValueRenderer = (item: Account | null): string => {
  if (item) {
    return item.name || '';
  }
  return '';
};

// Props specific to the HOC (excluding component's own props)
interface AccountsSuggestFieldOwnProps {
  // #withDialogActions
  openDialog: (name: string, payload?: any) => void;

  // #ownProps
  items: Account[];
  defaultSelectText?: string;
  filterByParentTypes?: string[];
  filterByTypes?: string[];
  filterByNormal?: string;
  filterByRootTypes?: string[];
  allowCreate?: boolean;
}

// Props that the HOC provides to the wrapped component (should be omitted from external props)
type ProvidedSuggestProps =
  | 'items'
  | 'itemPredicate'
  | 'onCreateItemSelect'
  | 'valueAccessor'
  | 'textAccessor'
  | 'labelAccessor'
  | 'resetOnClose'
  | 'createNewItemRenderer'
  | 'createNewItemFromQuery';

// Utility type to extract props from a component
type ComponentProps<C> = C extends ComponentType<infer P> ? P : never;

/**
 * HOC for Accounts Suggest Field logic.
 * Returns a component that accepts the wrapped component's props minus the ones provided by the HOC.
 */
function withAccountsSuggestFieldLogic<C extends ComponentType<any>>(
  Component: C,
): ComponentType<
  AccountsSuggestFieldOwnProps & Omit<ComponentProps<C>, ProvidedSuggestProps>
> {
  return function AccountsSuggestFieldLogic({
    // #withDialogActions
    openDialog,

    // #ownProps
    items,
    defaultSelectText = intl.formatMessage({ id: 'select_account' }),

    filterByParentTypes = [],
    filterByTypes = [],
    filterByNormal,
    filterByRootTypes = [],

    allowCreate,

    // SuggestProps - props that will be passed to Suggest/FSuggest
    ...suggestProps
  }: AccountsSuggestFieldOwnProps &
    Omit<ComponentProps<C>, ProvidedSuggestProps>) {
    // Extract onItemSelect so it doesn't override the blueprintjs-formik Suggest's
    // internal `handleItemSelected`, which is responsible for calling onCreateItemSelect.
    // Instead, adapt it to `onItemChange` which the wrapper properly calls for
    // non-create item selections.
    const { onItemSelect, ...restSuggestProps } = suggestProps as any;

    const filteredAccounts = usePreprocessingAccounts(items, {
      filterByParentTypes,
      filterByTypes,
      filterByNormal: filterByNormal ? [filterByNormal] : [],
      filterByRootTypes,
    });

    // When the accounts list refreshes after creation, auto-select the newly created account.
    // Uses a module-level variable so the pending name survives component remounts
    // (the table re-renders and remounts cells when the accounts list updates).
    // Matches by filterByRootTypes so only the instance that initiated the create picks it up.
    const filterKey = JSON.stringify(filterByRootTypes);
    useEffect(() => {
      if (!_pendingCreate || !onItemSelect) return;
      if (JSON.stringify(_pendingCreate.filterByRootTypes) !== filterKey) return;
      const created = filteredAccounts.find((a) => a.name === _pendingCreate!.name);
      if (created) {
        onItemSelect(created);
        _pendingCreate = null;
      }
    }, [filteredAccounts, onItemSelect, filterKey]);

    const handleCreateItemSelect = useCallback(
      (item: Account | Partial<Account>) => {
        if (!('id' in item) || !item.id) {
          _pendingCreate = { name: item.name || '', filterByRootTypes };

          // If the dropdown is filtered by root types, pre-fill the account type
          // in the dialog so the created account matches this dropdown's filter.
          // Prefer a type whose key matches the root type name (e.g. 'expense')
          // over the first match (which could be 'cost-of-goods-sold').
          const rootType = filterByRootTypes[0];
          const defaultAccountType = filterByRootTypes.length
            ? ACCOUNT_TYPES.find((t) => t.rootType === rootType && t.key === rootType)
              || ACCOUNT_TYPES.find((t) => t.rootType === rootType)
            : undefined;

          openDialog(DialogsName.AccountForm, {
            name: item.name,
            ...(defaultAccountType
              ? { accountType: defaultAccountType.key, action: AccountDialogAction.NewDefinedType }
              : {}),
          });
        }
      },
      [openDialog, filterByRootTypes],
    );
    // Maybe inject new item props to select component.
    const maybeCreateNewItemRenderer = allowCreate
      ? createNewItemRenderer
      : undefined;
    const maybeCreateNewItemFromQuery = allowCreate
      ? createNewItemFromQuery
      : undefined;

    // Build the SuggestProps to pass to the component
    const processedSuggestProps = {
      items: filteredAccounts,
      itemPredicate: filterAccountsPredicater,
      onCreateItemSelect: handleCreateItemSelect,
      valueAccessor: 'id' as const,
      textAccessor: 'name' as const,
      labelAccessor: 'code' as const,
      inputProps: { placeholder: defaultSelectText },
      resetOnClose: true,
      popoverProps: { minimal: true, boundary: 'window' as const },
      createNewItemRenderer: maybeCreateNewItemRenderer,
      createNewItemFromQuery: maybeCreateNewItemFromQuery,
      // Convert onItemSelect(account) → onItemChange(value, account) so the
      // blueprintjs-formik Suggest wrapper calls it correctly and the internal
      // create-item handler remains intact.
      ...(onItemSelect ? { onItemChange: (_value: any, item: Account) => onItemSelect(item) } : {}),
      ...restSuggestProps,
    } as ComponentProps<C>;

    return <Component {...processedSuggestProps} />;
  };
}
const AccountsSuggestFieldWithLogic = withAccountsSuggestFieldLogic(Suggest);
const FAccountsSuggestFieldWithLogic = withAccountsSuggestFieldLogic(FSuggest);

export const AccountsSuggestField = withDialogActions(
  AccountsSuggestFieldWithLogic,
);
export const FAccountsSuggestField = withDialogActions(
  FAccountsSuggestFieldWithLogic,
);
