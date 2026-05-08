export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  time: string;
  label?: string;
}

export interface ChatAction {
  id: string;
  label: string;
}

export interface ChatFlow {
  id: string;
  title: string;
  messages: ChatMessage[];
  actions: ChatAction[];
}

export const chatFlows: Record<string, ChatFlow> = {
  "track-order": {
    id: "track-order",
    title: "Track my order",
    messages: [
      {
        id: "m1",
        text: "Track my order",
        isUser: true,
        time: "1:15 PM",
      },
      {
        id: "m2",
        text: "To see your order status, provide your order details.",
        isUser: false,
        time: "1:15 PM",
        label: "Automated",
      },
    ],
    actions: [
      { id: "a1", label: "Enter Order Information" },
      { id: "a2", label: "Cancel" },
    ],
  },
  "shipping-info": {
    id: "shipping-info",
    title: "Where do we ship?",
    messages: [
      {
        id: "s1",
        text: "Where do we ship",
        isUser: true,
        time: "1:21 PM",
      },
      {
        id: "s2",
        text: "We ship worldwide 🌍\n\nAny delivery restrictions will appear at checkout, so you'll know in advance if your area is limited.\n\nFor questions about international shipping, contact us at customercare@lovelle.com 💌",
        isUser: false,
        time: "1:21 PM",
        label: "Automated",
      },
    ],
    actions: [],
  },
  "track-result": {
    id: "track-result",
    title: "Order Status",
    messages: [
      {
        id: "tr1",
        text: "My order number is 123456789\nMy email is marcella@gmail.com",
        isUser: true,
        time: "1:20 PM",
      },
      {
        id: "tr2",
        text: "Good news!\nYour order is on the way 🚚\n\nTap below to track it in real time:\nhttps://tracking.jne.co.id/track/INV123456789",
        isUser: false,
        time: "1:20 PM",
        label: "Automated",
      },
    ],
    actions: [],
  },
  "return-info": {
    id: "return-info",
    title: "How to return?",
    messages: [
      {
        id: "r1",
        text: "How to return",
        isUser: true,
        time: "1:22 PM",
      },
      {
        id: "r2",
        text: "Items can be returned within 14 days of delivery. Products must be new, unworn, with tags attached and in their original packaging.\n\nShipping, duties, and taxes are non-refundable. To start a return, fill out the Return Form in the Return Policy section, on our website or email return@lovelle.com — we'll guide you through the process 💌",
        isUser: false,
        time: "1:22 PM",
        label: "Automated",
      },
    ],
    actions: [],
  },
  "delivery-info": {
    id: "delivery-info",
    title: "Delivery details",
    messages: [
      {
        id: "d1",
        text: "Delivery Details",
        isUser: true,
        time: "1:23 PM",
      },
      {
        id: "d2",
        text: "Usually, production takes 3-8 business days, and delivery 1-10 days, depending on your location.\n\nFor more detailed information about your order, please contact us at customercare@lovelle.com — we'll be happy to assist you 💌",
        isUser: false,
        time: "1:23 PM",
        label: "Automated",
      },
    ],
    actions: [],
  },
};

// Global state for the current chat session to keep it persistent
export let activeChatMessages: ChatMessage[] = [];

export const setActiveChatMessages = (messages: ChatMessage[]) => {
  activeChatMessages = messages;
};

export const appendChatMessages = (messages: ChatMessage[]) => {
  activeChatMessages = [...activeChatMessages, ...messages];
};

export const resetChatSession = () => {
  activeChatMessages = [];
};
