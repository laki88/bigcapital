// @ts-nocheck
import React from 'react';
import { FormattedMessage as T } from '@/components';
import {
  SaleInvoiceAction,
  SaleEstimateAction,
  AbilitySubject,
  SaleReceiptAction,
  CustomerAction,
  PaymentReceiveAction,
  BillAction,
  VendorAction,
  PaymentMadeAction,
  AccountAction,
  ManualJournalAction,
  ExpenseAction,
  ItemAction,
  ReportsAction,
} from './abilityOption';

export const workflowSections = [
  {
    sectionTitle: <T id={'accounts_payable_a_p'} />,
    steps: [
      {
        label: <T id={'purchase_invoices'} />,
        link: '/bills',
        subject: AbilitySubject.Bill,
        ability: BillAction.View,
      },
      {
        label: <T id={'vendors'} />,
        link: '/vendors',
        subject: AbilitySubject.Vendor,
        ability: VendorAction.View,
      },
      {
        label: <T id={'vendors_payments'} />,
        link: '/payments-made',
        subject: AbilitySubject.PaymentMade,
        ability: PaymentMadeAction.View,
      },
    ],
  },
  {
    sectionTitle: <T id={'accounts_receivable_a_r'} />,
    steps: [
      {
        label: <T id={'sales_estimates'} />,
        link: '/estimates',
        subject: AbilitySubject.Estimate,
        ability: SaleEstimateAction.View,
      },
      {
        label: <T id={'sales_invoices'} />,
        link: '/invoices',
        subject: AbilitySubject.Invoice,
        ability: SaleInvoiceAction.View,
      },
      {
        label: <T id={'sales_receipts'} />,
        link: '/receipts',
        subject: AbilitySubject.Receipt,
        ability: SaleReceiptAction.View,
      },
    ],
  },
  {
    sectionTitle: <T id={'customer_management'} />,
    steps: [
      {
        label: <T id={'customers'} />,
        link: '/customers',
        subject: AbilitySubject.Customer,
        ability: CustomerAction.View,
      },
      {
        label: <T id={'customers_payments'} />,
        link: '/payments-received',
        subject: AbilitySubject.PaymentReceive,
        ability: PaymentReceiveAction.View,
      },
    ],
  },
];

export const sidebarItems = [
  {
    title: <T id={'financial_statements'} />,
    link: '/financial-reports',
    icon: 'chart',
    subject: AbilitySubject.Report,
    ability: ReportsAction.ALL,
  },
  {
    title: <T id={'chart_of_accounts'} />,
    link: '/accounts',
    icon: 'th',
    subject: AbilitySubject.Account,
    ability: AccountAction.View,
  },
  {
    title: <T id={'manual_journal'} />,
    link: '/manual-journals',
    icon: 'edit',
    subject: AbilitySubject.ManualJournal,
    ability: ManualJournalAction.View,
  },
  {
    title: <T id={'expenses'} />,
    link: '/expenses',
    icon: 'credit-card',
    subject: AbilitySubject.Expense,
    ability: ExpenseAction.View,
  },
  {
    title: <T id={'products_services_inventory'} />,
    link: '/items',
    icon: 'cube',
    subject: AbilitySubject.Item,
    ability: ItemAction.View,
  },
  {
    title: <T id={'inventory_adjustments'} />,
    link: '/inventory-adjustments',
    icon: 'settings',
    subject: AbilitySubject.InventoryAdjustment,
    ability: SaleInvoiceAction.View,
  },
];

// QB-style setup checklist items
export const setupChecklistItems = [
  {
    id: 'business-info',
    title: 'Add more business info',
    description: 'Fill in your company details to get the most out of Bigcapital.',
    steps: [],
    link: '/preferences/general',
    linkLabel: 'Go',
  },
  {
    id: 'organize-expenses',
    title: 'Organize expenses',
    description: 'Start tracking your expenses to stay organized',
    steps: [
      {
        number: 1,
        label: 'Link your business accounts',
        detail: 'Import your transactions without data entry.',
        link: '/cashflow-accounts',
        linkLabel: 'Go',
      },
      {
        number: 2,
        label: 'Confirm categorized expenses',
        detail: 'Show us how to automate more work for you.',
        link: null,
        linkLabel: null,
      },
    ],
  },
  {
    id: 'get-paid',
    title: 'Get paid online',
    description: 'Send invoices and get paid faster.',
    steps: [
      {
        number: 1,
        label: 'Create your first invoice',
        detail: 'Bill customers professionally with custom invoices.',
        link: '/invoices/new',
        linkLabel: 'Create Invoice',
      },
    ],
  },
  {
    id: 'ready-to-invoice',
    title: 'Get ready to invoice',
    description: 'Set up your products and services for faster invoicing.',
    steps: [
      {
        number: 1,
        label: 'Add products & services',
        detail: 'Add items you sell to create invoices quickly.',
        link: '/items',
        linkLabel: 'Go',
      },
    ],
  },
];
