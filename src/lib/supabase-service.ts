import { supabase } from './supabase';
import {
  customer as defaultCustomer,
  property as defaultProperty,
  financials as defaultFinancials,
  booking as defaultBooking,
  payments as defaultPayments,
  documents as defaultDocuments,
  queries as defaultQueries,
  updates as defaultUpdates,
} from '@/data/portal';

export interface CustomerProfile {
  id: string;
  customer_code: string;
  full_name: string;
  first_name: string;
  email: string;
  phone: string;
  address: string;
  emergency_contact: string | null;
  initials: string;
  relationship_manager: string;
  rm_phone: string;
}

export interface BookingData {
  id: string;
  booking_code: string;
  customer_id: string;
  unit_id: string;
  booking_amount: number;
  agreement_value: number;
  total_paid: number;
  outstanding_balance: number;
  paid_percentage: number;
  next_payment_amount: number;
  next_due_date: string;
  booking_date: string;
  possession_date: string;
  status: string;
  payment_status: string;
}

export interface PaymentItem {
  id: string;
  booking_id: string;
  installment_no: string;
  payment_date: string;
  description: string;
  amount: number;
  payment_method: string;
  transaction_id: string;
  receipt_url: string | null;
  status: string;
}

export interface DocumentItem {
  id: string;
  customer_id: string;
  unit_id: string;
  name: string;
  category: string;
  file_type: string;
  file_size: string;
  file_url: string | null;
  status: string;
  uploaded_date: string;
}

export interface QueryItem {
  id: string;
  ticket_code: string;
  customer_id: string;
  subject: string;
  category: string;
  priority: string;
  assigned_team: string;
  status: string;
  created_at: string;
}

export interface QueryMessage {
  id: string;
  query_id: string;
  sender_type: 'customer' | 'team';
  author_name: string;
  message: string;
  created_at: string;
}

/**
 * Fetch customer profile by email or ID
 */
export async function getCustomerProfile(identifier = 'divyraj.vala@example.com') {
  try {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .or(`email.eq.${identifier},customer_code.eq.${identifier}`)
      .limit(1)
      .single();

    if (error || !data) {
      return defaultCustomer;
    }

    return {
      name: data.full_name,
      firstName: data.first_name,
      customerId: data.customer_code,
      email: data.email,
      phone: data.phone,
      address: data.address,
      emergencyContact: data.emergency_contact || defaultCustomer.emergencyContact,
      initials: data.initials || 'DP',
      language: 'English',
      relationshipManager: data.relationship_manager,
      rmPhone: data.rm_phone,
    };
  } catch (err) {
    console.error('Error fetching customer profile from Supabase:', err);
    return defaultCustomer;
  }
}

/**
 * Fetch payments from Supabase
 */
export async function getPayments() {
  try {
    const { data, error } = await supabase
      .from('payments')
      .select('*')
      .order('installment_no', { ascending: true });

    if (error || !data || data.length === 0) {
      return defaultPayments;
    }

    return data.map((p: any) => ({
      id: p.installment_no ? `#${p.installment_no}` : p.id,
      stage: p.description,
      amount: p.amount,
      date: p.payment_date,
      mode: p.payment_method,
      txnId: p.transaction_id,
      status: p.status === 'Paid' ? 'Paid' : 'Pending',
      receiptUrl: p.receipt_url || '#',
    }));
  } catch (err) {
    console.error('Error fetching payments from Supabase:', err);
    return defaultPayments;
  }
}

/**
 * Fetch documents from Supabase
 */
export async function getDocuments() {
  try {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .order('uploaded_date', { ascending: false });

    if (error || !data || data.length === 0) {
      return defaultDocuments;
    }

    return data.map((d: any) => ({
      id: d.id,
      name: d.name,
      category: d.category,
      type: d.file_type,
      size: d.file_size,
      status: d.status,
      date: d.uploaded_date,
      url: d.file_url || '#',
    }));
  } catch (err) {
    console.error('Error fetching documents from Supabase:', err);
    return defaultDocuments;
  }
}

/**
 * Fetch queries and query messages from Supabase
 */
export async function getQueries() {
  try {
    const { data: queriesData, error: queriesError } = await supabase
      .from('queries')
      .select('*')
      .order('created_at', { ascending: false });

    if (queriesError || !queriesData || queriesData.length === 0) {
      return defaultQueries;
    }

    const { data: messagesData } = await supabase
      .from('query_messages')
      .select('*')
      .order('created_at', { ascending: true });

    return queriesData.map((q: any) => {
      const messages = (messagesData || [])
        .filter((m: any) => m.query_id === q.id)
        .map((m: any) => ({
          author: m.author_name,
          time: new Date(m.created_at).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
          text: m.message,
          by: m.sender_type,
        }));

      return {
        id: q.ticket_code || q.id,
        rawId: q.id,
        subject: q.subject,
        category: q.category,
        status: q.status,
        date: new Date(q.created_at).toISOString().split('T')[0],
        assignedTo: q.assigned_team,
        messages: messages.length > 0 ? messages : [
          {
            author: 'Customer Support',
            time: 'Just now',
            text: `Ticket ${q.ticket_code} created regarding ${q.subject}.`,
            by: 'team' as const,
          },
        ],
      };
    });
  } catch (err) {
    console.error('Error fetching queries from Supabase:', err);
    return defaultQueries;
  }
}

/**
 * Create a new query ticket in Supabase
 */
export async function createQueryTicket(subject: string, category: string, initialMessage: string) {
  try {
    const ticketCode = `BIQ${Math.floor(1000 + Math.random() * 9000)}`;
    const { data: customer } = await supabase.from('customers').select('id, full_name').limit(1).single();
    
    const customerId = customer?.id || 'ab83aef3-fca1-4972-bd93-19b3569f32b8';
    const customerName = customer?.full_name || 'Divyraj Vala';

    const { data: newQuery, error: qErr } = await supabase
      .from('queries')
      .insert([
        {
          ticket_code: ticketCode,
          customer_id: customerId,
          subject,
          category,
          priority: 'Medium',
          assigned_team: 'Customer Support',
          status: 'Open',
        },
      ])
      .select()
      .single();

    if (qErr) throw qErr;

    if (newQuery && initialMessage) {
      await supabase.from('query_messages').insert([
        {
          query_id: newQuery.id,
          sender_type: 'customer',
          author_name: customerName,
          message: initialMessage,
        },
      ]);
    }

    return { success: true, ticketCode, query: newQuery };
  } catch (err) {
    console.error('Error creating query ticket in Supabase:', err);
    return { success: false, error: err };
  }
}

/**
 * Add a message to an existing ticket
 */
export async function addQueryMessage(queryId: string, authorName: string, message: string, senderType: 'customer' | 'team' = 'customer') {
  try {
    const { data, error } = await supabase
      .from('query_messages')
      .insert([
        {
          query_id: queryId,
          sender_type: senderType,
          author_name: authorName,
          message,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    console.error('Error adding query message in Supabase:', err);
    return { success: false, error: err };
  }
}
